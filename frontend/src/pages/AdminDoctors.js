import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { getDoctors, createDoctor, updateDoctor, deleteDoctor } from "../services/api";

const EMPTY_FORM = { name: "", specialization: "", email: "", phone: "", experience: "", fee: "", bio: "", availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], availableTimeStart: "09:00", availableTimeEnd: "17:00" };
const ALL_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function AdminDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const { data } = await getDoctors({});
      setDoctors(data.data);
    } catch { toast.error("Failed to load doctors."); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchDoctors(); }, []);

  const openAdd = () => { setEditing(null); setForm(EMPTY_FORM); setErrors({}); setShowModal(true); };
  const openEdit = (doc) => {
    setEditing(doc._id);
    setForm({ name: doc.name, specialization: doc.specialization, email: doc.email, phone: doc.phone, experience: doc.experience, fee: doc.fee, bio: doc.bio || "", availableDays: doc.availableDays, availableTimeStart: doc.availableTimeStart, availableTimeEnd: doc.availableTimeEnd });
    setErrors({});
    setShowModal(true);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const toggleDay = (day) => {
    const days = form.availableDays.includes(day)
      ? form.availableDays.filter((d) => d !== day)
      : [...form.availableDays, day];
    setForm({ ...form, availableDays: days });
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.specialization.trim()) errs.specialization = "Specialization is required";
    if (!form.email) errs.email = "Email is required";
    if (!form.phone.trim()) errs.phone = "Phone is required";
    if (!form.experience) errs.experience = "Experience is required";
    if (!form.fee) errs.fee = "Fee is required";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSaving(true);
    try {
      if (editing) {
        await updateDoctor(editing, form);
        toast.success("Doctor record updated successfully");
      } else {
        await createDoctor(form);
        toast.success("Doctor record created successfully");
      }
      setShowModal(false);
      fetchDoctors();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this doctor?")) return;
    try {
      await deleteDoctor(id);
      toast.success("Doctor record deleted successfully");
      fetchDoctors();
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed.");
    }
  };

  return (
    <div className="container" style={{ padding: "2rem 1.5rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
        <div className="page-header" style={{ margin: 0 }}>
          <h1>Manage Doctors</h1>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Doctor</button>
      </div>

      {loading ? (
        <div className="spinner-wrap"><div className="spinner" /></div>
      ) : (
        <div className="card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Specialization</th>
                  <th>Experience</th>
                  <th>Fee (Rs.)</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {doctors.length === 0 ? (
                  <tr><td colSpan={6} style={{ textAlign: "center", color: "var(--text-light)", padding: "3rem" }}>No doctors added yet.</td></tr>
                ) : doctors.map((doc) => (
                  <tr key={doc._id}>
                    <td><strong>Dr. {doc.name}</strong></td>
                    <td>{doc.specialization}</td>
                    <td>{doc.experience} yrs</td>
                    <td>{doc.fee}</td>
                    <td>{doc.phone}</td>
                    <td>
                      <div style={{ display: "flex", gap: "0.4rem" }}>
                        <button className="btn btn-outline btn-sm" onClick={() => openEdit(doc)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(doc._id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: "1rem" }}>
          <div className="card" style={{ width: "100%", maxWidth: 580, maxHeight: "90vh", overflow: "auto" }}>
            <div className="card-header" style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{editing ? "Edit Doctor" : "Add New Doctor"}</span>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="card-body" style={{ padding: "1.5rem" }}>
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                  {[["name", "Full Name", "text", "Dr. Jane Smith"], ["specialization", "Specialization", "text", "Cardiology"], ["email", "Email", "email", "doctor@example.com"], ["phone", "Phone", "tel", "+92 300 0000000"]].map(([name, label, type, placeholder]) => (
                    <div className="form-group" key={name} style={{ margin: 0 }}>
                      <label className="form-label">{label}</label>
                      <input className={`form-control ${errors[name] ? "error" : ""}`} type={type} name={name} placeholder={placeholder} value={form[name]} onChange={handleChange} />
                      {errors[name] && <p className="form-error">{errors[name]}</p>}
                    </div>
                  ))}
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Experience (years)</label>
                    <input className={`form-control ${errors.experience ? "error" : ""}`} type="number" name="experience" min="0" value={form.experience} onChange={handleChange} />
                    {errors.experience && <p className="form-error">{errors.experience}</p>}
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Consultation Fee (Rs.)</label>
                    <input className={`form-control ${errors.fee ? "error" : ""}`} type="number" name="fee" min="0" value={form.fee} onChange={handleChange} />
                    {errors.fee && <p className="form-error">{errors.fee}</p>}
                  </div>
                </div>

                <div className="form-group" style={{ marginTop: "0.75rem" }}>
                  <label className="form-label">Bio (optional)</label>
                  <textarea className="form-control" name="bio" rows={2} value={form.bio} onChange={handleChange} style={{ resize: "vertical" }} />
                </div>

                <div className="form-group">
                  <label className="form-label">Available Days</label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {ALL_DAYS.map((day) => (
                      <button key={day} type="button" onClick={() => toggleDay(day)}
                        style={{ padding: "0.3rem 0.75rem", borderRadius: 99, fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", border: form.availableDays.includes(day) ? "2px solid var(--primary)" : "1.5px solid var(--border)", background: form.availableDays.includes(day) ? "var(--primary-light)" : "white", color: form.availableDays.includes(day) ? "var(--primary)" : "var(--text-mid)" }}>
                        {day.slice(0, 3)}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Start Time</label>
                    <input className="form-control" type="time" name="availableTimeStart" value={form.availableTimeStart} onChange={handleChange} />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">End Time</label>
                    <input className="form-control" type="time" name="availableTimeEnd" value={form.availableTimeEnd} onChange={handleChange} />
                  </div>
                </div>

                <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.25rem", justifyContent: "flex-end" }}>
                  <button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? "Saving…" : editing ? "Save Changes" : "Add Doctor"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
