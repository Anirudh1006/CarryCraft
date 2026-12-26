import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { registerUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullname: "", email: "", password: "", contact: "" });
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
      await registerUser(form);
      navigate("/shop");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't create your account. Please try again.");
    }
    setLoading(false);
  }

  return (
    <div className="max-w-md mx-auto px-5 py-16">
      <h1 className="font-display text-3xl font-semibold mb-2">Create your account</h1>
      <p className="font-body text-ink/60 mb-8">Join CarryCraft to start shopping.</p>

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
          type="tel"
          placeholder="Contact number"
          value={form.contact}
          onChange={update("contact")}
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

        {error && <p className="font-body text-sm text-rust">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-saddle text-cream font-body font-medium py-3 rounded-full hover:bg-saddleDark transition-colors disabled:opacity-50"
        >
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="font-body text-sm text-ink/60 mt-6">
        Already have an account?{" "}
        <Link to="/login" className="text-rust hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
