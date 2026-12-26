import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, admin, logout } = useAuth();
  const { itemCount } = useCart();
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    navigate(query ? `/shop?search=${encodeURIComponent(query)}` : "/shop");
  }

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur stitch-b">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center gap-6">
        <Link to="/" className="font-display text-2xl font-semibold text-ink tracking-tight shrink-0">
          Carry<span className="text-rust">Craft</span>
        </Link>

        <form onSubmit={handleSearch} className="flex-1 hidden sm:flex items-center">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search totes, backpacks, duffels…"
            className="w-full bg-canvas border-2 border-ink/15 rounded-full px-4 py-2 font-body text-sm focus:outline-none focus:border-saddle"
          />
        </form>

        <nav className="flex items-center gap-5 font-body text-sm font-medium">
          <Link to="/shop" className="hover:text-rust transition-colors">Shop</Link>

          {admin ? (
            <Link to="/admin" className="hover:text-rust transition-colors">Dashboard</Link>
          ) : (
            <Link to="/cart" className="relative hover:text-rust transition-colors">
              Cart
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-rust text-cream text-[10px] font-mono rounded-full w-4 h-4 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          )}

          {user || admin ? (
            <>
              {user && <Link to="/orders" className="hover:text-rust transition-colors">Orders</Link>}
              <button onClick={handleLogout} className="text-ink/70 hover:text-rust transition-colors">
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-saddle text-cream px-4 py-2 rounded-full hover:bg-saddleDark transition-colors"
            >
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
