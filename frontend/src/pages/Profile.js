import React, { useState } from "react";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import { updateProfile } from "../services/api";

export default function Profile() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const { data } = await updateProfile(form);
      // Update stored user with new name/phone but keep token
      const updated = { ...user, name: data.data.name, phone: data.data.phone };
      localStorage.setItem("user", JSON.stringify(updated));
      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: "2rem 1.5rem", maxWidth: 560 }}>
      <div className="page-header">
        <h1>My Profile</h1>
        <p>Update your personal information</p>
      </div>

      <div className="card">
        <div className="card-body" style={{ padding: "2rem" }}>
          {/* Read-only info */}
          <div style={{ background: "var(--bg)", borderRadius: "var(--radius-sm)", padding: "1rem", marginBottom: "1.5rem" }}>
            <div style={{ fontSize: "0.75rem", color: "var(--text-light)", textTransform: "uppercase", fontWeight: 600, marginBottom: "0.5rem" }}>Account Info</div>
            <div style={{ fontSize: "0.875rem" }}>
              <strong>Email:</strong> {user?.email} &nbsp;·&nbsp; <strong>Role:</strong>{" "}
              <span style={{ textTransform: "capitalize" }}>{user?.role}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className={`form-control ${errors.name ? "error" : ""}`} type="text" name="name" value={form.name} onChange={handleChange} />
              {errors.name && <p className="form-error">{errors.name}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input className="form-control" type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+92 300 0000000" />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Saving…" : "Save Changes"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
