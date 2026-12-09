import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import { apiRequest, formatIDR } from '../api';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    apiRequest(`/api/products/${encodeURIComponent(slug)}`)
      .then((data) => setProduct(data.product))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [slug]);

  function handleAdd() {
    if (!product) return;
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <Layout>
      {loading ? (
        <section className="px-16 py-24 text-center text-gray-500">Loading...</section>
      ) : product ? (
        <section className="px-6 md:px-16 py-24">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="relative h-[500px] overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-center">
                <h1 className="text-3xl uppercase tracking-wider mb-4">{product.name}</h1>
                <p className="text-2xl font-semibold mb-6">Rp {formatIDR(product.price)}</p>
                <div className="mb-8">
                  <p className="text-gray-700 leading-relaxed">{product.description}</p>
                </div>
                <button
                  onClick={handleAdd}
                  className="inline-block px-8 py-3 bg-black text-white text-sm uppercase tracking-wider hover:bg-gray-800 transition-colors cursor-pointer w-fit"
                >
                  {added ? 'Added to Cart' : 'Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="px-6 md:px-16 py-24 text-center">
          <h1 className="text-3xl uppercase tracking-wider mb-4">Product Not Found</h1>
          <p className="text-gray-500 mb-8">The product you&apos;re looking for doesn&apos;t exist.</p>
          <Link
            to="/"
            className="inline-block px-8 py-3 bg-black text-white text-sm uppercase tracking-wider hover:bg-gray-800 transition-colors"
          >
            Back to Home
          </Link>
        </section>
      )}
    </Layout>
  );
}
