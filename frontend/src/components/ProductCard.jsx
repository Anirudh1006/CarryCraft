import { Link } from "react-router-dom";
import { API_BASE_URL } from "../api/axios";

function imageUrl(path) {
  if (!path) return "https://placehold.co/400x400/EDE6D6/6B4226?text=CarryCraft";
  if (path.startsWith("http")) return path;
  return `${API_BASE_URL}${path}`;
}

export default function ProductCard({ product }) {
  const finalPrice = product.price - (product.price * (product.discount || 0)) / 100;

  return (
    <Link
      to={`/product/${product._id}`}
      className="group block bg-cream rounded-2xl shadow-tag border-2 border-ink/10 overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
    >
      <div
        className="aspect-square flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: product.bgcolor || "#DDD3BC" }}
      >
        <img
          src={imageUrl(product.image)}
          alt={product.name}
          className="max-h-[85%] max-w-[85%] object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-4 stitch relative">
        {/* luggage-tag hole punch */}
        <span className="tag-hole absolute -top-[9px] left-5"></span>

        <h3 className="font-display font-semibold text-ink truncate">{product.name}</h3>
        <p className="font-mono text-xs text-ink/50 mt-0.5 uppercase tracking-wide">
          {product.category || "Bag"}
        </p>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-mono font-semibold text-rust">₹{finalPrice.toFixed(0)}</span>
          {product.discount > 0 && (
            <span className="font-mono text-xs text-ink/40 line-through">₹{product.price}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
