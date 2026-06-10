import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Full name is required";
    if (!form.email) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email";
    if (!form.password) errs.password = "Password is required";
    else if (form.password.length < 6) errs.password = "Password must be at least 6 characters";
    if (form.password !== form.confirmPassword) errs.confirmPassword = "Passwords do not match";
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
      const data = await register({ name: form.name, email: form.email, phone: form.phone, password: form.password });
      toast.success(data.message || "Account created successfully!");
      navigate("/appointments");
    } catch (err) {
      setApiError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "calc(100vh - 65px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1rem" }}>
      <div style={{ width: "100%", maxWidth: 460 }}>
        <div className="card">
          <div className="card-body" style={{ padding: "2.5rem" }}>
            <h2 style={{ marginBottom: "0.4rem", fontSize: "1.8rem" }}>Create account</h2>
            <p style={{ color: "var(--text-mid)", marginBottom: "1.75rem", fontSize: "0.9rem" }}>
              Book your first appointment in minutes
            </p>

            {apiError && <div className="alert alert-error">{apiError}</div>}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className={`form-control ${errors.name ? "error" : ""}`} type="text" name="name" placeholder="Ahmad Ali" value={form.name} onChange={handleChange} />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className={`form-control ${errors.email ? "error" : ""}`} type="email" name="email" placeholder="you@example.com" value={form.email} onChange={handleChange} />
                {errors.email && <p className="form-error">{errors.email}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number <span style={{ color: "var(--text-light)", fontWeight: 400 }}>(optional)</span></label>
                <input className="form-control" type="tel" name="phone" placeholder="+92 300 0000000" value={form.phone} onChange={handleChange} />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input className={`form-control ${errors.password ? "error" : ""}`} type="password" name="password" placeholder="At least 6 characters" value={form.password} onChange={handleChange} />
                {errors.password && <p className="form-error">{errors.password}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <input className={`form-control ${errors.confirmPassword ? "error" : ""}`} type="password" name="confirmPassword" placeholder="Re-enter password" value={form.confirmPassword} onChange={handleChange} />
                {errors.confirmPassword && <p className="form-error">{errors.confirmPassword}</p>}
              </div>

              <button type="submit" className="btn btn-primary btn-block" disabled={loading} style={{ marginTop: "0.5rem" }}>
                {loading ? "Creating account…" : "Create Account"}
              </button>
            </form>

            <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.875rem", color: "var(--text-mid)" }}>
              Already have an account? <Link to="/login" style={{ color: "var(--primary)", fontWeight: 600 }}>Log in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
