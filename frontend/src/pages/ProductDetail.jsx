import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api, { API_BASE_URL } from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { PageLoader } from "../components/RouteGuards";

function imageUrl(path) {
  if (!path) return "https://placehold.co/600x600/EDE6D6/6B4226?text=CarryCraft";
  if (path.startsWith("http")) return path;
  return `${API_BASE_URL}${path}`;
}

export default function ProductDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    api
      .get(`/product/${id}`)
      .then((res) => setProduct(res.data.product))
      .catch(() => setError("This product couldn't be found."));
  }, [id]);

  if (error) return <p className="max-w-6xl mx-auto px-5 py-16 font-body text-rust">{error}</p>;
  if (!product) return <PageLoader />;

  const finalPrice = product.price - (product.price * (product.discount || 0)) / 100;

  async function handleAddToCart() {
    if (!user) {
      navigate("/login");
      return;
    }
    setAdding(true);
    await addToCart(product._id, qty);
    setAdding(false);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="max-w-6xl mx-auto px-5 py-12 grid md:grid-cols-2 gap-12">
      <div
        className="aspect-square rounded-3xl flex items-center justify-center"
        style={{ backgroundColor: product.bgcolor || "#DDD3BC" }}
      >
        <img src={imageUrl(product.image)} alt={product.name} className="max-h-[80%] max-w-[80%] object-contain" />
      </div>

      <div>
        <p className="font-mono text-xs uppercase tracking-wide text-ink/50">
          {product.category || "Bag"}
        </p>
        <h1 className="font-display text-4xl font-semibold mt-1">{product.name}</h1>

        <div className="flex items-baseline gap-3 mt-4">
          <span className="font-mono text-2xl font-semibold text-rust">₹{finalPrice.toFixed(0)}</span>
          {product.discount > 0 && (
            <>
              <span className="font-mono text-ink/40 line-through">₹{product.price}</span>
              <span className="font-mono text-xs bg-olive/10 text-olive px-2 py-1 rounded-full">
                {product.discount}% off
              </span>
            </>
          )}
        </div>

        <p className="font-body text-ink/70 mt-6 leading-relaxed">
          {product.description || "A dependable, well-stitched bag built for daily carry."}
        </p>

        <p className="font-body text-sm mt-4 text-ink/60">
          {product.stock > 0 ? `${product.stock} in stock` : "Currently out of stock"}
        </p>

        <div className="flex items-center gap-4 mt-8">
          <div className="flex items-center border-2 border-ink/15 rounded-full">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="px-4 py-2 font-mono hover:text-rust"
            >
              −
            </button>
            <span className="font-mono w-8 text-center">{qty}</span>
            <button onClick={() => setQty((q) => q + 1)} className="px-4 py-2 font-mono hover:text-rust">
              +
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={adding || product.stock === 0}
            className="flex-1 bg-saddle text-cream font-body font-medium py-3 rounded-full hover:bg-saddleDark transition-colors disabled:opacity-50"
          >
            {added ? "Added to cart ✓" : adding ? "Adding…" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
