import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const validate = () => {
    const errs = {};
    if (!form.email) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email";
    if (!form.password) errs.password = "Password is required";
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
    setApiError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const data = await login(form);
      toast.success(data.message || "Login successful!");
      navigate(data.data.role === "admin" ? "/admin" : "/appointments");
    } catch (err) {
      setApiError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "calc(100vh - 65px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1rem" }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div className="card">
          <div className="card-body" style={{ padding: "2.5rem" }}>
            <h2 style={{ marginBottom: "0.4rem", fontSize: "1.8rem" }}>Welcome back</h2>
            <p style={{ color: "var(--text-mid)", marginBottom: "1.75rem", fontSize: "0.9rem" }}>
              Log in to manage your appointments
            </p>

            {apiError && <div className="alert alert-error">{apiError}</div>}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label">Email address</label>
                <input className={`form-control ${errors.email ? "error" : ""}`} type="email" name="email" placeholder="you@example.com" value={form.email} onChange={handleChange} />
                {errors.email && <p className="form-error">{errors.email}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input className={`form-control ${errors.password ? "error" : ""}`} type="password" name="password" placeholder="••••••••" value={form.password} onChange={handleChange} />
                {errors.password && <p className="form-error">{errors.password}</p>}
              </div>

              <button type="submit" className="btn btn-primary btn-block" disabled={loading} style={{ marginTop: "0.5rem" }}>
                {loading ? "Logging in…" : "Log In"}
              </button>
            </form>

            <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.875rem", color: "var(--text-mid)" }}>
              Don't have an account? <Link to="/register" style={{ color: "var(--primary)", fontWeight: 600 }}>Register</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
