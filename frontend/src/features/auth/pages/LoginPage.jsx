import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../authApi";
import { setAccessToken } from "../../../lib/tokenStorage";

export default function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await login(formData);
      setAccessToken(response.accessToken);
      
      // Navigate based on role
      if (response.role === "ADMIN") navigate("/admin");
      else if (response.role === "BUSINESS") navigate("/business");
      else navigate("/user");
    } catch (err) {
      setError(err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-panel px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-lg border border-line bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-ink text-center">Sign in</h1>

        {error && (
          <div className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-600 border border-red-100">
            {error}
          </div>
        )}

        <div className="mt-6 space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Email</span>
            <input 
              required
              className="mt-1 w-full rounded-md border border-line px-3 py-2 focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all" 
              type="email" 
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Password</span>
            <input 
              required
              className="mt-1 w-full rounded-md border border-line px-3 py-2 focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all" 
              type="password" 
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </label>
          <button 
            disabled={loading}
            className="w-full rounded-md bg-brand px-4 py-2 font-semibold text-white hover:bg-brand/90 disabled:opacity-50 transition-colors"
          >
            {loading ? "Signing in..." : "Continue"}
          </button>
        </div>
        <p className="mt-4 text-sm text-slate-600 text-center">
          New here? <Link className="font-medium text-brand hover:underline" to="/register">Create an account</Link>
        </p>
      </form>
    </main>
  );
}
