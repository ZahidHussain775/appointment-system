import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getAppointments, patchAppointment, deleteAppointment } from "../services/api";

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [error, setError] = useState("");

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const { data } = await getAppointments(filter ? { status: filter } : {});
      setAppointments(data.data);
    } catch {
      setError("Failed to load appointments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAppointments(); }, [filter]);

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this appointment?")) return;
    try {
      await patchAppointment(id, { status: "cancelled" });
      toast.success("Appointment cancelled.");
      fetchAppointments();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not cancel appointment.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this appointment permanently?")) return;
    try {
      await deleteAppointment(id);
      toast.success("Appointment deleted.");
      fetchAppointments();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete appointment.");
    }
  };

  const statusFilters = ["", "pending", "confirmed", "completed", "cancelled"];

  return (
    <div className="container" style={{ padding: "2rem 1.5rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
        <div className="page-header" style={{ margin: 0 }}>
          <h1>My Appointments</h1>
        </div>
        <Link to="/doctors" className="btn btn-primary">+ New Appointment</Link>
      </div>

      {/* Status filter tabs */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
        {statusFilters.map((s) => (
          <button
            key={s || "all"} onClick={() => setFilter(s)}
            className="btn btn-sm"
            style={{
              background: filter === s ? "var(--primary)" : "white",
              color: filter === s ? "white" : "var(--text-mid)",
              border: "1.5px solid var(--border)",
            }}
          >
            {s ? s.charAt(0).toUpperCase() + s.slice(1) : "All"}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="spinner-wrap"><div className="spinner" /></div>
      ) : error ? (
        <div className="alert alert-error">{error}</div>
      ) : appointments.length === 0 ? (
        <div className="empty-state">
          <h3>No appointments found</h3>
          <p style={{ marginBottom: "1rem" }}>Book your first appointment with a doctor</p>
          <Link to="/doctors" className="btn btn-primary">Find a Doctor</Link>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {appointments.map((appt) => (
            <div key={appt._id} className="card">
              <div className="card-body" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.4rem" }}>
                    <span style={{ fontWeight: 700 }}>Dr. {appt.doctor?.name}</span>
                    <span className={`badge badge-${appt.status}`}>{appt.status}</span>
                  </div>
                  <div style={{ fontSize: "0.875rem", color: "var(--text-mid)" }}>
                    {appt.doctor?.specialization} &nbsp;·&nbsp; {appt.date} at {appt.time}
                  </div>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-mid)", marginTop: "0.3rem" }}>
                    <em>{appt.reason}</em>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  {appt.status === "pending" && (
                    <>
                      <button className="btn btn-outline btn-sm" onClick={() => handleCancel(appt._id)}>Cancel</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(appt._id)}>Delete</button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
