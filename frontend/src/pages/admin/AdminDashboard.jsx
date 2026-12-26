import { useEffect, useState } from "react";
import api, { API_BASE_URL } from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import ProductFormModal from "./ProductFormModal";

function imageUrl(path) {
  if (!path) return "https://placehold.co/80x80/EDE6D6/6B4226?text=Bag";
  if (path.startsWith("http")) return path;
  return `${API_BASE_URL}${path}`;
}

export default function AdminDashboard() {
  const { admin } = useAuth();
  const [tab, setTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [error, setError] = useState("");

  async function loadProducts() {
    const res = await api.get("/product");
    setProducts(res.data.products);
  }

  async function loadOrders() {
    const res = await api.get("/owner/orders");
    setOrders(res.data.orders);
  }

  useEffect(() => {
    setLoading(true);
    Promise.all([loadProducts(), loadOrders()])
      .catch(() => setError("Couldn't reach the backend."))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id) {
    if (!confirm("Delete this product? This can't be undone.")) return;
    await api.delete(`/owner/products/${id}`);
    loadProducts();
  }

  function openAddModal() {
    setEditingProduct(null);
    setModalOpen(true);
  }

  function openEditModal(product) {
    setEditingProduct(product);
    setModalOpen(true);
  }

  function handleSaved() {
    setModalOpen(false);
    loadProducts();
  }

  async function handleStatusChange(orderId, status) {
    await api.put(`/owner/orders/${orderId}/status`, { status });
    loadOrders();
  }

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-semibold">Admin dashboard</h1>
          <p className="font-body text-ink/50 text-sm mt-1">Signed in as {admin?.fullname || admin?.email}</p>
        </div>
        {tab === "products" && (
          <button
            onClick={openAddModal}
            className="bg-rust text-cream px-5 py-2.5 rounded-full font-body text-sm font-medium hover:bg-saddleDark transition-colors"
          >
            + Add product
          </button>
        )}
      </div>

      <div className="flex gap-1 mb-6 stitch-b pb-0">
        {["products", "orders"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2.5 font-body text-sm font-medium capitalize rounded-t-lg ${
              tab === t ? "bg-cream border-2 border-b-0 border-ink/10" : "text-ink/50"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {error && <p className="font-body text-rust mb-4">{error}</p>}
      {loading && <p className="font-body text-ink/50">Loading…</p>}

      {!loading && tab === "products" && (
        <div className="bg-cream border-2 border-ink/10 rounded-2xl overflow-hidden">
          {products.length === 0 ? (
            <p className="font-body text-ink/50 p-6">No products yet. Add your first bag above.</p>
          ) : (
            <table className="w-full text-left">
              <thead>
                <tr className="stitch-b font-body text-xs uppercase tracking-wide text-ink/50">
                  <th className="p-4">Product</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4"></th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id} className="stitch-b last:border-b-0">
                    <td className="p-4 flex items-center gap-3">
                      <img src={imageUrl(p.image)} alt={p.name} className="w-12 h-12 rounded-lg object-cover" style={{ backgroundColor: p.bgcolor }} />
                      <span className="font-body font-medium">{p.name}</span>
                    </td>
                    <td className="p-4 font-body text-sm text-ink/60">{p.category || "—"}</td>
                    <td className="p-4 font-mono text-sm">
                      ₹{p.price}
                      {p.discount > 0 && <span className="text-rust text-xs ml-1">(-{p.discount}%)</span>}
                    </td>
                    <td className="p-4 font-mono text-sm">{p.stock ?? 0}</td>
                    <td className="p-4 text-right space-x-3">
                      <button onClick={() => openEditModal(p)} className="font-body text-sm text-saddle hover:underline">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(p._id)} className="font-body text-sm text-rust hover:underline">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {!loading && tab === "orders" && (
        <div className="space-y-4">
          {orders.length === 0 && <p className="font-body text-ink/50">No orders placed yet.</p>}
          {orders.map((order) => (
            <div key={order._id} className="border-2 border-ink/10 rounded-2xl p-5 bg-cream">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs text-ink/50">
                  #{order._id.slice(-6).toUpperCase()} · {order.user?.fullname || order.user?.email || "Unknown user"} ·{" "}
                  {new Date(order.createdAt).toLocaleDateString()}
                </span>
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                  className="font-mono text-xs border-2 border-ink/15 rounded-full px-3 py-1"
                >
                  <option value="placed">Placed</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <div className="font-body text-sm text-ink/70">
                {order.items.map((item, i) => (
                  <div key={i}>
                    {item.name} × {item.quantity}
                  </div>
                ))}
              </div>
              <div className="font-mono text-rust font-semibold mt-2">₹{order.totalAmount.toFixed(0)}</div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <ProductFormModal product={editingProduct} onClose={() => setModalOpen(false)} onSaved={handleSaved} />
      )}
    </div>
  );
}
