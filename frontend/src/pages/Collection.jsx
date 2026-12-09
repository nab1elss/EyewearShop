import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

export default function Collection() {
  return (
    <Layout>
      <section className="px-6 md:px-16 py-24">
        <h1 className="text-5xl uppercase tracking-widest mb-20">Collection</h1>

        <div className="space-y-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <Link to="/shop?collection=2026%20Collection" className="block">
              <img
                src="https://gm-dev-resource.gentlemonster.com/catalog/category/sunglasses/image/74a04575-0eb8-4954-a666-65f6f9a10b0d/4.jentlesalon_collectionplp_pc.jpg"
                alt="2026 Collection"
                className="h-[500px] w-full object-cover hover:opacity-80 transition-opacity"
              />
            </Link>
            <div>
              <h2 className="text-3xl uppercase mb-6">2026 Collection</h2>
              <p className="text-gray-500 leading-relaxed">
                Bold silhouettes inspired by modern architecture and dark aesthetics.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl uppercase mb-6">Salon Collection</h2>
              <p className="text-gray-500 leading-relaxed">
                Lightweight frames with minimal expression.
              </p>
            </div>
            <Link to="/shop?collection=Salon%20Collection" className="block">
              <img
                src="https://gm-dev-resource.gentlemonster.com/catalog/category/sunglasses/image/a41deb6d-12e3-46f7-bb64-7f249df32511/7.24optical_collectionplp_pc.jpg"
                alt="Salon Collection"
                className="h-[500px] w-full object-cover hover:opacity-80 transition-opacity"
              />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
