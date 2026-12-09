import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children, flushTop = false }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <Navbar />
      <main className={`flex-1 ${flushTop ? '' : 'pt-20'}`}>{children}</main>
      <Footer />
    </div>
  );
}
