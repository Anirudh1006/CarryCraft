import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const search = searchParams.get("search") || "";
  const [searchInput, setSearchInput] = useState(search);
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (maxPrice) params.maxPrice = maxPrice;

    api
      .get("/product", { params })
      .then((res) => setProducts(res.data.products))
      .catch(() => setError("Couldn't reach the backend. Is it running on http://localhost:3000?"))
      .finally(() => setLoading(false));
  }, [search, maxPrice]);

  function handleSearchSubmit(e) {
    e.preventDefault();
    setSearchParams(searchInput ? { search: searchInput } : {});
  }

  const sortedProducts = [...products].sort((a, b) => {
    const priceA = a.price - (a.price * (a.discount || 0)) / 100;
    const priceB = b.price - (b.price * (b.discount || 0)) / 100;
    if (sort === "low") return priceA - priceB;
    if (sort === "high") return priceB - priceA;
    return 0;
  });

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <h1 className="font-display text-3xl font-semibold mb-6">
        {search ? `Results for "${search}"` : "All bags"}
      </h1>

      <form
        onSubmit={handleSearchSubmit}
        className="flex flex-wrap gap-3 mb-8 items-center bg-cream stitch-b pb-6"
      >
        <input
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search bags…"
          className="border-2 border-ink/15 rounded-full px-4 py-2 text-sm font-body flex-1 min-w-[200px] focus:outline-none focus:border-saddle"
        />
        <input
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          placeholder="Max price"
          className="border-2 border-ink/15 rounded-full px-4 py-2 text-sm font-body w-32 focus:outline-none focus:border-saddle"
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border-2 border-ink/15 rounded-full px-4 py-2 text-sm font-body focus:outline-none focus:border-saddle"
        >
          <option value="default">Sort: Featured</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
        <button
          type="submit"
          className="bg-saddle text-cream px-5 py-2 rounded-full text-sm font-medium hover:bg-saddleDark transition-colors"
        >
          Search
        </button>
      </form>

      {loading && <p className="font-body text-ink/50">Loading bags…</p>}
      {error && <p className="font-body text-rust">{error}</p>}
      {!loading && !error && sortedProducts.length === 0 && (
        <p className="font-body text-ink/50">No bags match your search.</p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {sortedProducts.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
}
