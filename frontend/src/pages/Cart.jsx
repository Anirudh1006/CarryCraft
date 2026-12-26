import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { API_BASE_URL } from "../api/axios";

function imageUrl(path) {
  if (!path) return "https://placehold.co/150x150/EDE6D6/6B4226?text=Bag";
  if (path.startsWith("http")) return path;
  return `${API_BASE_URL}${path}`;
}

export default function Cart() {
  const { cart, subtotal, updateQuantity, removeFromCart, loading } = useCart();
  const navigate = useNavigate();

  if (loading) return <p className="max-w-4xl mx-auto px-5 py-16 font-body text-ink/50">Loading cart…</p>;

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-5 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold mb-3">Your cart is empty</h1>
        <p className="font-body text-ink/60 mb-6">Find a bag you like and it'll show up here.</p>
        <Link to="/shop" className="bg-saddle text-cream px-6 py-3 rounded-full font-body hover:bg-saddleDark">
          Browse bags
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-5 py-12">
      <h1 className="font-display text-3xl font-semibold mb-8">Your cart</h1>

      <div className="space-y-4">
        {cart.map(({ product, quantity }) => {
          const finalPrice = product.price - (product.price * (product.discount || 0)) / 100;
          return (
            <div key={product._id} className="flex gap-4 items-center bg-cream border-2 border-ink/10 rounded-2xl p-4">
              <div
                className="w-20 h-20 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: product.bgcolor || "#DDD3BC" }}
              >
                <img src={imageUrl(product.image)} alt={product.name} className="max-h-[80%] max-w-[80%] object-contain" />
              </div>

              <div className="flex-1">
                <Link to={`/product/${product._id}`} className="font-display font-semibold hover:text-rust">
                  {product.name}
                </Link>
                <p className="font-mono text-sm text-rust mt-1">₹{finalPrice.toFixed(0)}</p>
              </div>

              <div className="flex items-center border-2 border-ink/15 rounded-full">
                <button
                  onClick={() => updateQuantity(product._id, Math.max(1, quantity - 1))}
                  className="px-3 py-1 font-mono hover:text-rust"
                >
                  −
                </button>
                <span className="font-mono w-6 text-center text-sm">{quantity}</span>
                <button
                  onClick={() => updateQuantity(product._id, quantity + 1)}
                  className="px-3 py-1 font-mono hover:text-rust"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => removeFromCart(product._id)}
                className="font-body text-sm text-ink/40 hover:text-rust ml-2"
              >
                Remove
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex items-center justify-between stitch pt-6">
        <span className="font-display text-xl font-semibold">Subtotal</span>
        <span className="font-mono text-xl text-rust font-semibold">₹{subtotal.toFixed(0)}</span>
      </div>

      <button
        onClick={() => navigate("/checkout")}
        className="w-full mt-6 bg-rust text-cream font-body font-medium py-3 rounded-full hover:bg-saddleDark transition-colors"
      >
        Proceed to checkout
      </button>
    </div>
  );
}
