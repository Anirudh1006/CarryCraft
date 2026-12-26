import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { cart, subtotal, refreshCart } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState("");
  const [contact, setContact] = useState("");
  const [error, setError] = useState("");
  const [placing, setPlacing] = useState(false);

  async function handlePlaceOrder(e) {
    e.preventDefault();
    setError("");
    setPlacing(true);
    try {
      await api.post("/user/order", { address, contact });
      await refreshCart();
      navigate("/orders");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't place your order. Please try again.");
    }
    setPlacing(false);
  }

  if (cart.length === 0) {
    return (
      <p className="max-w-2xl mx-auto px-5 py-16 font-body text-ink/60">
        Your cart is empty — add a bag before checking out.
      </p>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-5 py-12">
      <h1 className="font-display text-3xl font-semibold mb-8">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="space-y-5">
        <div>
          <label className="font-body text-sm font-medium block mb-1">Delivery address</label>
          <textarea
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            rows={3}
            className="w-full border-2 border-ink/15 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-saddle"
            placeholder="Flat, street, city, PIN code"
          />
        </div>

        <div>
          <label className="font-body text-sm font-medium block mb-1">Contact number</label>
          <input
            required
            type="tel"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className="w-full border-2 border-ink/15 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-saddle"
            placeholder="10-digit mobile number"
          />
        </div>

        <div className="flex items-center justify-between stitch pt-4">
          <span className="font-display font-semibold">Total</span>
          <span className="font-mono text-rust font-semibold">₹{subtotal.toFixed(0)}</span>
        </div>

        {error && <p className="font-body text-sm text-rust">{error}</p>}

        <button
          type="submit"
          disabled={placing}
          className="w-full bg-rust text-cream font-body font-medium py-3 rounded-full hover:bg-saddleDark transition-colors disabled:opacity-50"
        >
          {placing ? "Placing order…" : "Place order"}
        </button>
      </form>
    </div>
  );
}
