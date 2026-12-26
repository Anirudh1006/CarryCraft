import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AdminRegister() {
  const { registerAdmin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullname: "", email: "", password: "", gstin: "", adminSecret: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(field) {
    return (e) => setForm({ ...form, [field]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await registerAdmin(form);
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't create the admin account.");
    }
    setLoading(false);
  }

  return (
    <div className="max-w-md mx-auto px-5 py-16">
      <h1 className="font-display text-3xl font-semibold mb-2">Set up admin access</h1>
      <p className="font-body text-ink/60 mb-8">
        You'll need the admin secret key from your backend's config file (
        <code className="font-mono text-xs">config/development.json</code>).
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          required
          placeholder="Full name"
          value={form.fullname}
          onChange={update("fullname")}
          className="w-full border-2 border-ink/15 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-saddle"
        />
        <input
          required
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={update("email")}
          className="w-full border-2 border-ink/15 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-saddle"
        />
        <input
          placeholder="GSTIN (optional)"
          value={form.gstin}
          onChange={update("gstin")}
          className="w-full border-2 border-ink/15 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-saddle"
        />
        <input
          required
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={update("password")}
          className="w-full border-2 border-ink/15 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-saddle"
        />
        <input
          required
          type="password"
          placeholder="Admin secret key"
          value={form.adminSecret}
          onChange={update("adminSecret")}
          className="w-full border-2 border-ink/15 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-saddle"
        />

        {error && <p className="font-body text-sm text-rust">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-ink text-cream font-body font-medium py-3 rounded-full hover:bg-ink/80 transition-colors disabled:opacity-50"
        >
          {loading ? "Creating…" : "Create admin account"}
        </button>
      </form>
    </div>
  );
}
