import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalQuantity } = useCart();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    if (searchOpen && allProducts.length === 0) {
      apiRequest('/api/products')
        .then((data) => setAllProducts(data.products || []))
        .catch(() => {});
    }
  }, [searchOpen, allProducts.length]);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') setSearchOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProducts = allProducts.filter((p) =>
    p.name.toLowerCase().includes(keyword.toLowerCase())
  );

  function handleLogout() {
    logout();
    setMobileOpen(false);
    navigate('/');
  }

  return (
    <>
      <nav className="w-full fixed top-0 left-0 z-40 text-sm tracking-wide bg-white/85 backdrop-blur-md text-black border-b border-gray-100 transition-all duration-300">
        <div className="max-w-[1400px] mx-auto px-6 md:px-14 h-20 grid grid-cols-3 items-center">
          {/* LEFT */}
          <div className="hidden md:flex gap-8 uppercase justify-self-start">
            <Link to="/collection" className="nav-hover">
              Collections
            </Link>
            <Link to="/shop" className="nav-hover">
              Shop
            </Link>
          </div>

          {/* CENTER */}
          <div className="col-start-2 text-center text-xl md:text-2xl font-semibold tracking-widest justify-self-center whitespace-nowrap">
            <Link to="/">BERKAH LENS</Link>
          </div>

          {/* RIGHT */}
          <div className="col-start-3 flex justify-self-end items-center gap-5 md:gap-6 text-lg">
            <button
              onClick={() => setSearchOpen(true)}
              className="nav-hover cursor-pointer"
              aria-label="Search"
            >
              <i className="bi bi-search"></i>
            </button>

            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link
                    to="/admin/dashboard"
                    className="hidden md:inline text-xs uppercase tracking-wider border px-2 py-1 hover:bg-black hover:text-white transition"
                  >
                    Admin
                  </Link>
                )}
                <Link to="/profile" className="nav-hover" aria-label="Profile">
                  <i className="bi bi-person"></i>
                </Link>
                <button
                  onClick={handleLogout}
                  className="hidden md:inline nav-hover cursor-pointer"
                  aria-label="Logout"
                >
                  <i className="bi bi-box-arrow-right"></i>
                </button>
              </>
            ) : (
              <Link to="/login" className="nav-hover" aria-label="Login">
                <i className="bi bi-person"></i>
              </Link>
            )}

            <Link to="/cart" className="relative nav-hover" aria-label="Cart">
              <i className="bi bi-bag"></i>
              {totalQuantity > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] rounded-full px-1.5 leading-4">
                  {totalQuantity}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden text-xl cursor-pointer"
              aria-label="Toggle Menu"
            >
              <i className="bi bi-list"></i>
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {mobileOpen && (
          <div className="md:hidden border-t bg-white/95 backdrop-blur-md text-black">
            <div className="flex flex-col px-10 py-6 gap-4 uppercase">
              <Link to="/shop" onClick={() => setMobileOpen(false)} className="nav-hover">
                Shop
              </Link>
              <Link to="/collection" onClick={() => setMobileOpen(false)} className="nav-hover">
                Collections
              </Link>
              <Link to="/cart" onClick={() => setMobileOpen(false)} className="nav-hover">
                Cart
              </Link>
              {user ? (
                <>
                  {user.role === 'admin' && (
                    <Link
                      to="/admin/dashboard"
                      onClick={() => setMobileOpen(false)}
                      className="nav-hover"
                    >
                      Admin Panel
                    </Link>
                  )}
                  <Link
                    to="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="nav-hover"
                  >
                    Profile
                  </Link>
                  <Link
                    to="/order-history"
                    onClick={() => setMobileOpen(false)}
                    className="nav-hover"
                  >
                    Order History
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="nav-hover text-left uppercase cursor-pointer"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="nav-hover">
                    Login
                  </Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)} className="nav-hover">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* SEARCH OVERLAY */}
      {searchOpen && (
        <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-6 py-20">
            <div className="flex items-center border-b pb-4">
              <input
                type="text"
                autoFocus
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search eyewear"
                className="w-full text-2xl outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="text-xl ml-4 cursor-pointer"
                aria-label="Close Search"
              >
                <i className="bi bi-x"></i>
              </button>
            </div>

            <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-6">
              {filteredProducts.length === 0 ? (
                <p className="text-gray-500 col-span-full">No results found</p>
              ) : (
                filteredProducts.map((p) => (
                  <Link
                    key={p.id}
                    to={`/product/${p.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="group block"
                  >
                    <div className="overflow-hidden bg-gray-100">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-48 object-cover transition duration-500 group-hover:scale-110"
                      />
                    </div>
                    <p className="mt-2 text-sm tracking-wide">{p.name}</p>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
