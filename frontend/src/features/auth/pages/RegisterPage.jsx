import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../authApi";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER"
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await register(formData);
      navigate("/login");
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-panel px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-lg rounded-lg border border-line bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-ink">Create account</h1>
        
        {error && (
          <div className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-600 border border-red-100">
            {error}
          </div>
        )}

        <div className="mt-6 grid gap-4">
          <input 
            required
            className="rounded-md border border-line px-3 py-2 focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all" 
            placeholder="Name" 
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input 
            required
            className="rounded-md border border-line px-3 py-2 focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all" 
            placeholder="Email" 
            type="email" 
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <input 
            required
            className="rounded-md border border-line px-3 py-2 focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all" 
            placeholder="Password (min 8 chars)" 
            type="password" 
            minLength={8}
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
          <select 
            className="rounded-md border border-line px-3 py-2 focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all" 
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          >
            <option value="USER">User</option>
            <option value="BUSINESS">Business</option>
          </select>
          <button 
            disabled={loading}
            className="rounded-md bg-brand px-4 py-2 font-semibold text-white hover:bg-brand/90 disabled:opacity-50 transition-colors"
          >
            {loading ? "Creating account..." : "Register"}
          </button>
        </div>
        <p className="mt-4 text-sm text-slate-600 text-center">
          Already registered? <Link className="font-medium text-brand hover:underline" to="/login">Sign in</Link>
        </p>
      </form>
    </main>
  );
}
