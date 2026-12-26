import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { PageLoader } from "../components/RouteGuards";

const statusColors = {
  placed: "bg-brass/20 text-saddleDark",
  shipped: "bg-olive/15 text-olive",
  delivered: "bg-olive/20 text-olive",
  cancelled: "bg-rust/15 text-rust",
};

export default function Orders() {
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    api.get("/user/orders").then((res) => setOrders(res.data.orders));
  }, []);

  if (orders === null) return <PageLoader />;

  if (orders.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold mb-3">No orders yet</h1>
        <p className="font-body text-ink/60 mb-6">Once you place an order, it'll show up here.</p>
        <Link to="/shop" className="bg-saddle text-cream px-6 py-3 rounded-full font-body hover:bg-saddleDark">
          Browse bags
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-5 py-12">
      <h1 className="font-display text-3xl font-semibold mb-8">Your orders</h1>

      <div className="space-y-5">
        {orders.map((order) => (
          <div key={order._id} className="border-2 border-ink/10 rounded-2xl p-5 bg-cream">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs text-ink/50">
                Order #{order._id.slice(-6).toUpperCase()} ·{" "}
                {new Date(order.createdAt).toLocaleDateString()}
              </span>
              <span
                className={`font-mono text-xs px-3 py-1 rounded-full capitalize ${
                  statusColors[order.status] || "bg-ink/10"
                }`}
              >
                {order.status}
              </span>
            </div>

            <div className="stitch pt-3 space-y-1">
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between font-body text-sm">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-mono">₹{(item.price * item.quantity).toFixed(0)}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between mt-3 pt-3 stitch font-display font-semibold">
              <span>Total</span>
              <span className="font-mono text-rust">₹{order.totalAmount.toFixed(0)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
