import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { getAppointments, patchAppointment, deleteAppointment } from "../services/api";

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filter) params.status = filter;
      if (dateFilter) params.date = dateFilter;
      const { data } = await getAppointments(params);
      setAppointments(data.data);
    } catch { toast.error("Failed to load appointments."); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchAppointments(); }, [filter, dateFilter]);

  const handleStatus = async (id, status) => {
    try {
      await patchAppointment(id, { status });
      toast.success(`Appointment updated successfully`);
      fetchAppointments();
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this appointment?")) return;
    try {
      await deleteAppointment(id);
      toast.success("Appointment deleted successfully");
      fetchAppointments();
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed.");
    }
  };

  const statusFilters = ["", "pending", "confirmed", "completed", "cancelled"];

  return (
    <div className="container" style={{ padding: "2rem 1.5rem" }}>
      <div className="page-header">
        <h1>All Appointments</h1>
        <p>Manage and update appointment statuses</p>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.5rem", flexWrap: "wrap", alignItems: "center" }}>
        {statusFilters.map((s) => (
          <button key={s || "all"} onClick={() => setFilter(s)} className="btn btn-sm"
            style={{ background: filter === s ? "var(--primary)" : "white", color: filter === s ? "white" : "var(--text-mid)", border: "1.5px solid var(--border)" }}>
            {s ? s.charAt(0).toUpperCase() + s.slice(1) : "All"}
          </button>
        ))}
        <input type="date" className="form-control" style={{ width: "auto", padding: "0.4rem 0.75rem", fontSize: "0.85rem" }} value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
        {dateFilter && <button className="btn btn-ghost btn-sm" onClick={() => setDateFilter("")}>Clear Date</button>}
      </div>

      {loading ? (
        <div className="spinner-wrap"><div className="spinner" /></div>
      ) : (
        <div className="card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.length === 0 ? (
                  <tr><td colSpan={7} style={{ textAlign: "center", color: "var(--text-light)", padding: "3rem" }}>No appointments found.</td></tr>
                ) : appointments.map((a) => (
                  <tr key={a._id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{a.patient?.name}</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-light)" }}>{a.patient?.email}</div>
                    </td>
                    <td>Dr. {a.doctor?.name}</td>
                    <td>{a.date}</td>
                    <td>{a.time}</td>
                    <td style={{ maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.reason}</td>
                    <td><span className={`badge badge-${a.status}`}>{a.status}</span></td>
                    <td>
                      <div style={{ display: "flex", gap: "0.3rem", flexWrap: "wrap" }}>
                        {a.status === "pending" && (
                          <button className="btn btn-sm" style={{ background: "var(--primary-light)", color: "var(--primary)", border: "none" }} onClick={() => handleStatus(a._id, "confirmed")}>Confirm</button>
                        )}
                        {(a.status === "pending" || a.status === "confirmed") && (
                          <button className="btn btn-sm" style={{ background: "var(--accent-light)", color: "#00875a", border: "none" }} onClick={() => handleStatus(a._id, "completed")}>Complete</button>
                        )}
                        {a.status !== "cancelled" && (
                          <button className="btn btn-sm" style={{ background: "var(--danger-light)", color: "var(--danger)", border: "none" }} onClick={() => handleStatus(a._id, "cancelled")}>Cancel</button>
                        )}
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(a._id)}>Del</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
