import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getDoctorById, createAppointment } from "../services/api";

const TIME_SLOTS = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"];

export default function BookAppointment() {
  const { doctorId } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [docLoading, setDocLoading] = useState(true);
  const [form, setForm] = useState({ date: "", time: "", reason: "", notes: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getDoctorById(doctorId);
        setDoctor(data.data);
      } catch {
        toast.error("Doctor not found.");
        navigate("/doctors");
      } finally {
        setDocLoading(false);
      }
    };
    fetch();
  }, [doctorId]);

  const validate = () => {
    const errs = {};
    if (!form.date) errs.date = "Date is required";
    else if (new Date(form.date) < new Date(new Date().toDateString())) errs.date = "Date cannot be in the past";
    if (!form.time) errs.time = "Time slot is required";
    if (!form.reason.trim()) errs.reason = "Reason is required";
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
      await createAppointment({ doctor: doctorId, ...form });
      toast.success("Appointment booked successfully!");
      navigate("/appointments");
    } catch (err) {
      setApiError(err.response?.data?.message || "Failed to book appointment.");
    } finally {
      setLoading(false);
    }
  };

  if (docLoading) return <div className="spinner-wrap"><div className="spinner" /></div>;
  if (!doctor) return null;

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="container" style={{ padding: "2rem 1.5rem", maxWidth: 640 }}>
      <Link to={`/doctors/${doctorId}`} style={{ color: "var(--text-mid)", fontSize: "0.875rem", display: "inline-flex", alignItems: "center", gap: "0.3rem", marginBottom: "1.5rem" }}>
        ← Back to Doctor Profile
      </Link>

      {/* Doctor summary */}
      <div className="card" style={{ marginBottom: "1.5rem" }}>
        <div className="card-body" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
          <div>
            <div style={{ fontSize: "0.75rem", color: "var(--text-light)", textTransform: "uppercase", fontWeight: 600 }}>Booking with</div>
            <div style={{ fontWeight: 700, fontSize: "1.1rem" }}>Dr. {doctor.name}</div>
            <div style={{ color: "var(--text-mid)", fontSize: "0.875rem" }}>{doctor.specialization}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontWeight: 700, color: "var(--accent)", fontSize: "1.2rem" }}>Rs. {doctor.fee}</div>
            <div style={{ fontSize: "0.75rem", color: "var(--text-light)" }}>consultation fee</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">Book Your Appointment</div>
        <div className="card-body" style={{ padding: "2rem" }}>
          {apiError && <div className="alert alert-error">{apiError}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label">Appointment Date</label>
              <input className={`form-control ${errors.date ? "error" : ""}`} type="date" name="date" min={today} value={form.date} onChange={handleChange} />
              {errors.date && <p className="form-error">{errors.date}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Select Time Slot</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot} type="button"
                    onClick={() => { setForm({ ...form, time: slot }); setErrors({ ...errors, time: "" }); }}
                    style={{
                      padding: "0.45rem 0.85rem", borderRadius: 99, fontSize: "0.83rem", fontWeight: 600, cursor: "pointer",
                      border: form.time === slot ? "2px solid var(--primary)" : "1.5px solid var(--border)",
                      background: form.time === slot ? "var(--primary-light)" : "white",
                      color: form.time === slot ? "var(--primary)" : "var(--text-mid)",
                    }}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              {errors.time && <p className="form-error">{errors.time}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Reason for Visit</label>
              <textarea
                className={`form-control ${errors.reason ? "error" : ""}`}
                name="reason" rows={3}
                placeholder="Briefly describe your symptoms or reason for visiting…"
                value={form.reason} onChange={handleChange}
                style={{ resize: "vertical" }}
              />
              {errors.reason && <p className="form-error">{errors.reason}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Additional Notes <span style={{ color: "var(--text-light)", fontWeight: 400 }}>(optional)</span></label>
              <textarea className="form-control" name="notes" rows={2} placeholder="Any other information…" value={form.notes} onChange={handleChange} style={{ resize: "vertical" }} />
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? "Booking…" : "Confirm Appointment"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
