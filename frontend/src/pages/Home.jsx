import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { apiRequest, formatIDR } from '../api';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest('/api/products')
      .then((data) => setProducts(data.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout flushTop>
      <section id="hero" className="relative h-screen overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="https://gm-prd-resource.gentlemonster.com/main/banner/745797614844190277/dc673826-17a9-4253-b4e5-d0f681db7017/main_0_pc_1920*990.mp4"
            type="video/mp4"
          />
        </video>
      </section>

      <section className="px-6 md:px-16 py-24">
        <h2 className="text-3xl uppercase tracking-wider mb-12">Featured Products</h2>

        {loading ? (
          <p className="text-gray-500">Loading products...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {products.slice(0, 3).map((product) => (
              <div key={product.id} className="group">
                <div className="relative h-[420px] overflow-hidden bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                  />
                  <img
                    src={product.image_hover || product.image}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                </div>

                <div className="mt-4">
                  <h3 className="uppercase tracking-wider text-sm">{product.name}</h3>
                  <p className="text-gray-500 mt-1">Rp {formatIDR(product.price)}</p>
                  <Link
                    to={`/product/${product.slug}`}
                    className="inline-block mt-2 px-4 py-2 bg-black text-white text-sm uppercase tracking-wider hover:bg-gray-800 transition-colors"
                  >
                    View Product
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
}
