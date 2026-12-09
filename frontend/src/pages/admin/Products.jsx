import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { apiRequest, formatIDR } from '../../api';

const EMPTY_FORM = {
  name: '',
  price: '',
  image: '',
  image_hover: '',
  description: '',
  collection: '',
  stok: '50',
};

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  async function loadProducts() {
    try {
      const data = await apiRequest('/api/admin/products');
      setProducts(data.products || []);
    } catch {
      setProducts([]);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormOpen(true);
  }

  function openEdit(product) {
    setEditingId(product.id);
    setForm({
      name: product.name || '',
      price: String(product.price || ''),
      image: product.image || '',
      image_hover: product.image_hover || '',
      description: product.description || '',
      collection: product.collection || '',
      stok: String(product.stok ?? 0),
    });
    setFormOpen(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      stok: Number(form.stok || 0),
    };
    if (editingId) {
      await apiRequest(`/api/admin/products/${editingId}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
    } else {
      await apiRequest('/api/admin/products', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }
    setFormOpen(false);
    loadProducts();
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this product?')) return;
    await apiRequest(`/api/admin/products/${id}`, { method: 'DELETE' });
    loadProducts();
  }

  return (
    <AdminLayout>
      <div className="p-8 bg-gradient-to-br from-gray-50 to-gray-200 min-h-screen rounded-xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Manage Products</h1>
              <p className="text-gray-600">Total {products.length} products</p>
            </div>
            <button
              onClick={openCreate}
              className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <i className="bi bi-plus-circle"></i>
              Add Product
            </button>
          </div>

          {formOpen && (
            <form
              onSubmit={handleSave}
              className="bg-white rounded-xl shadow-lg p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Product Name"
                className="border p-2 rounded"
                required
              />
              <input
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="Price (IDR)"
                className="border p-2 rounded"
                required
              />
              <input
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="Image URL"
                className="border p-2 rounded"
                required
              />
              <input
                value={form.image_hover}
                onChange={(e) => setForm({ ...form, image_hover: e.target.value })}
                placeholder="Hover Image URL (optional)"
                className="border p-2 rounded"
              />
              <input
                value={form.collection}
                onChange={(e) => setForm({ ...form, collection: e.target.value })}
                placeholder="Collection (e.g. 2026 Collection)"
                className="border p-2 rounded"
              />
              <input
                type="number"
                value={form.stok}
                onChange={(e) => setForm({ ...form, stok: e.target.value })}
                placeholder="Stock"
                className="border p-2 rounded"
              />
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Description"
                className="border p-2 rounded md:col-span-2"
              />
              <div className="md:col-span-2 flex gap-3">
                <button
                  type="submit"
                  className="bg-black text-white px-5 py-2 rounded cursor-pointer"
                >
                  {editingId ? 'Update Product' : 'Create Product'}
                </button>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="bg-gray-200 px-5 py-2 rounded cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    className="w-full h-48 object-cover"
                    alt={product.name}
                  />
                  {product.collection && (
                    <span className="absolute top-2 left-2 bg-gray-500 text-white text-xs px-2 py-1 rounded-full">
                      {product.collection}
                    </span>
                  )}
                  <span className="absolute top-2 right-2 bg-white text-black text-xs px-2 py-1 rounded-full shadow">
                    Stock: {product.stok}
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1 truncate">{product.name}</h3>
                  <p className="text-lg font-bold text-blue-600 mb-2">
                    Rp {formatIDR(product.price)}
                  </p>
                  {product.description && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                  )}

                  <div className="flex gap-2">
                    <button
                      onClick={() => openEdit(product)}
                      className="flex-1 bg-gray-100 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-200 text-sm cursor-pointer"
                    >
                      <i className="bi bi-pencil mr-1"></i>Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="flex-1 bg-red-100 text-red-700 px-3 py-2 rounded-lg hover:bg-red-200 text-sm cursor-pointer"
                    >
                      <i className="bi bi-trash mr-1"></i>Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
