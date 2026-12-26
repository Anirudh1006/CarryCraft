import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await loginUser(email, password);
      navigate("/shop");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't log in. Check your details and try again.");
    }
    setLoading(false);
  }

  return (
    <div className="max-w-md mx-auto px-5 py-16">
      <h1 className="font-display text-3xl font-semibold mb-2">Welcome back</h1>
      <p className="font-body text-ink/60 mb-8">Log in to shop and track your orders.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          required
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border-2 border-ink/15 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-saddle"
        />
        <input
          required
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border-2 border-ink/15 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-saddle"
        />

        {error && <p className="font-body text-sm text-rust">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-saddle text-cream font-body font-medium py-3 rounded-full hover:bg-saddleDark transition-colors disabled:opacity-50"
        >
          {loading ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="font-body text-sm text-ink/60 mt-6">
        New here?{" "}
        <Link to="/register" className="text-rust hover:underline">
          Create an account
        </Link>
      </p>
      <p className="font-body text-xs text-ink/40 mt-2">
        Managing the store?{" "}
        <Link to="/admin/login" className="hover:underline">
          Admin login
        </Link>
      </p>
    </div>
  );
}
