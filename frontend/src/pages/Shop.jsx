import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Layout from '../components/Layout';
import { apiRequest, formatIDR } from '../api';
import { useCart } from '../context/CartContext';

export default function Shop() {
  const [searchParams] = useSearchParams();
  const collection = searchParams.get('collection') || '';
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    const query = collection ? `?collection=${encodeURIComponent(collection)}` : '';
    apiRequest(`/api/products${query}`)
      .then((data) => setProducts(data.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [collection]);

  return (
    <Layout>
      <section className="px-6 md:px-16 py-20">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-16">
          <h1 className="text-4xl uppercase tracking-wider">
            {collection ? collection.replace(/-/g, ' ') : 'Shop'}
          </h1>
          {collection && (
            <Link to="/shop" className="text-sm underline uppercase tracking-wider">
              View All Products
            </Link>
          )}
        </div>

        {loading ? (
          <p className="text-gray-500">Loading products...</p>
        ) : products.length === 0 ? (
          <p className="text-gray-500">No products found in this collection.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {products.map((product) => (
              <div key={product.id} className="border p-4 flex flex-col justify-between">
                <Link to={`/product/${product.slug}`}>
                  <img
                    src={product.image || 'https://via.placeholder.com/400x500'}
                    alt={product.name}
                    className="mb-4 w-full h-72 object-cover bg-gray-100"
                  />
                  <h2 className="font-semibold mb-2">{product.name}</h2>
                </Link>
                <div>
                  <p className="font-bold mb-4">IDR {formatIDR(product.price)}</p>
                  <button
                    onClick={() => addToCart(product)}
                    className="border w-full py-2 mt-2 btn-hover text-center cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
}
