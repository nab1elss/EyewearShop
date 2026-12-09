import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import { store } from './src/data/store.js';
import { signToken, requireAuth, requireAdmin } from './src/middleware/auth.js';

const app = express();

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use(express.json());

function toSlug(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

// Health check
app.get('/api', (_req, res) => {
  res.json({
    service: 'EyewearShop API',
    status: 'ok',
    endpoints: ['/api/health', '/api/products', '/api/auth/login', '/api/orders'],
  });
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Public Products
app.get('/api/products', (req, res) => {
  const { collection, q } = req.query;
  let items = store.products;

  if (collection) {
    const target = String(collection).toLowerCase();
    items = items.filter((p) => (p.collection || '').toLowerCase() === target);
  }

  if (q) {
    const keyword = String(q).toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(keyword) ||
        (p.description || '').toLowerCase().includes(keyword) ||
        (p.collection || '').toLowerCase().includes(keyword)
    );
  }

  res.json({ products: items });
});

app.get('/api/products/:slug', (req, res) => {
  const { slug } = req.params;
  const product = store.products.find(
    (p) => p.slug === slug || String(p.id) === slug
  );
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json({ product });
});

// Auth
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, password_confirmation } = req.body || {};

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }
  if (String(password).length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters' });
  }
  if (password_confirmation !== undefined && password !== password_confirmation) {
    return res.status(400).json({ error: 'Password confirmation does not match' });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  if (store.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    return res.status(409).json({ error: 'Email is already registered' });
  }

  const newUser = {
    id: store.nextUserId++,
    name: String(name).trim(),
    email: normalizedEmail,
    passwordHash: bcrypt.hashSync(password, 10),
    role: 'user',
  };
  store.users.push(newUser);

  const token = signToken(newUser);
  res.status(201).json({ token, user: sanitizeUser(newUser) });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const user = store.users.find((u) => u.email.toLowerCase() === normalizedEmail);

  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = signToken(user);
  res.json({ token, user: sanitizeUser(user) });
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  const user = store.users.find((u) => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json({ user: sanitizeUser(user) });
});

app.put('/api/auth/profile', requireAuth, (req, res) => {
  const user = store.users.find((u) => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const { name, email } = req.body || {};
  if (name) user.name = String(name).trim();
  if (email) user.email = String(email).trim().toLowerCase();

  const token = signToken(user);
  res.json({ token, user: sanitizeUser(user) });
});

// Orders (User)
app.post('/api/orders', requireAuth, (req, res) => {
  const { phone, address, items } = req.body || {};
  if (!phone || !address) {
    return res.status(400).json({ error: 'Phone and address are required' });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }

  const user = store.users.find((u) => u.id === req.user.id) || req.user;
  const orderItems = [];
  let total = 0;

  for (const item of items) {
    const product = store.products.find((p) => p.id === Number(item.product_id));
    if (!product) {
      return res.status(404).json({ error: `Product ${item.product_id} not found` });
    }
    const qty = Math.max(1, Number(item.quantity || 1));
    total += product.price * qty;
    orderItems.push({
      product_id: product.id,
      price: product.price,
      qty,
      product: {
        id: product.id,
        name: product.name,
        slug: product.slug,
        image: product.image,
      },
    });
  }

  const order = {
    id: store.nextOrderId++,
    user_id: user.id,
    name: user.name,
    email: user.email,
    phone: String(phone),
    address: String(address),
    total,
    status: 'pending',
    created_at: new Date().toISOString(),
    items: orderItems,
  };
  store.orders.unshift(order);

  res.status(201).json({ order });
});

app.get('/api/orders/my', requireAuth, (req, res) => {
  const orders = store.orders.filter((o) => o.user_id === req.user.id);
  res.json({ orders });
});

// Admin endpoints
app.get('/api/admin/dashboard', requireAdmin, (_req, res) => {
  const pendingOrders = store.orders.filter((o) => o.status === 'pending');
  const totalRevenue = store.orders
    .filter((o) => o.status === 'completed')
    .reduce((sum, o) => sum + o.total, 0);

  res.json({
    totalProducts: store.products.length,
    pendingOrdersCount: pendingOrders.length,
    totalRevenue,
  });
});

app.get('/api/admin/products', requireAdmin, (_req, res) => {
  res.json({ products: [...store.products].reverse() });
});

app.post('/api/admin/products', requireAdmin, (req, res) => {
  const { name, price, image, image_hover, description, collection, stok } = req.body || {};
  if (!name || price === undefined || !image) {
    return res.status(400).json({ error: 'Name, price, and image are required' });
  }

  const product = {
    id: store.nextProductId++,
    name: String(name).trim(),
    slug: toSlug(name) || `product-${Date.now()}`,
    price: Number(price),
    image: String(image),
    image_hover: image_hover ? String(image_hover) : String(image),
    description: description ? String(description) : '',
    collection: collection ? String(collection) : '',
    stok: stok !== undefined ? Number(stok) : 0,
  };

  store.products.push(product);
  res.status(201).json({ product });
});

app.put('/api/admin/products/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const product = store.products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const { name, price, image, image_hover, description, collection, stok } = req.body || {};
  if (name) {
    product.name = String(name).trim();
    product.slug = toSlug(name) || product.slug;
  }
  if (price !== undefined) product.price = Number(price);
  if (image) product.image = String(image);
  if (image_hover !== undefined) product.image_hover = image_hover || product.image;
  if (description !== undefined) product.description = String(description);
  if (collection !== undefined) product.collection = String(collection);
  if (stok !== undefined) product.stok = Number(stok);

  res.json({ product });
});

app.delete('/api/admin/products/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const index = store.products.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  store.products.splice(index, 1);
  res.json({ success: true });
});

app.get('/api/admin/orders', requireAdmin, (_req, res) => {
  res.json({ orders: store.orders });
});

app.put('/api/admin/orders/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const order = store.orders.find((o) => o.id === id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  order.status = 'completed';
  res.json({ order });
});

if (!process.env.VERCEL) {
  const port = process.env.PORT || 5000;
  app.listen(port, () => {
    console.log(`EyewearShop API running at http://localhost:${port}`);
  });
}

export default app;
