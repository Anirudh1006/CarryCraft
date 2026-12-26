import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/product")
      .then((res) => setProducts(res.data.products.slice(0, 4)))
      .catch(() => setError("Couldn't reach the backend. Is it running on http://localhost:3000?"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-saddle text-cream stitch-b relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-brass mb-4">
              Handled with care — since day one
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-semibold leading-[1.05]">
              Bags built for
              <br />
              wherever you're headed.
            </h1>
            <p className="font-body text-cream/80 mt-5 max-w-md">
              Totes, backpacks and duffels made to carry the everyday and the
              once-in-a-while. Browse the collection and find the one that fits your trip.
            </p>
            <Link
              to="/shop"
              className="inline-block mt-8 bg-rust text-cream font-body font-medium px-7 py-3 rounded-full hover:bg-brass hover:text-ink transition-colors"
            >
              Shop the collection
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="border-2 border-dashed border-cream/30 rounded-3xl aspect-square flex items-center justify-center">
              <span className="font-display text-9xl text-cream/20">CC</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="max-w-6xl mx-auto px-5 py-16">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="font-display text-2xl font-semibold">Fresh off the workbench</h2>
          <Link to="/shop" className="font-body text-sm text-rust hover:underline">
            View all →
          </Link>
        </div>

        {loading && <p className="font-body text-ink/50">Loading bags…</p>}
        {error && <p className="font-body text-rust">{error}</p>}

        {!loading && !error && products.length === 0 && (
          <p className="font-body text-ink/50">
            No products yet — add some from the admin dashboard.
          </p>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
