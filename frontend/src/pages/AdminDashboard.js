import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAppointments, getDoctors } from "../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ total: 0, pending: 0, confirmed: 0, completed: 0, cancelled: 0, doctors: 0 });
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const [apptRes, docRes] = await Promise.all([getAppointments(), getDoctors()]);
        const appts = apptRes.data.data;
        setStats({
          total: appts.length,
          pending: appts.filter((a) => a.status === "pending").length,
          confirmed: appts.filter((a) => a.status === "confirmed").length,
          completed: appts.filter((a) => a.status === "completed").length,
          cancelled: appts.filter((a) => a.status === "cancelled").length,
          doctors: docRes.data.data.length,
        });
        setRecent(appts.slice(0, 5));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const statCards = [
    { label: "Total Appointments", value: stats.total, color: "var(--primary)" },
    { label: "Pending", value: stats.pending, color: "#b7791f" },
    { label: "Confirmed", value: stats.confirmed, color: "var(--primary)" },
    { label: "Completed", value: stats.completed, color: "var(--accent)" },
    { label: "Cancelled", value: stats.cancelled, color: "var(--danger)" },
    { label: "Active Doctors", value: stats.doctors, color: "#7c3aed" },
  ];

  return (
    <div className="container" style={{ padding: "2rem 1.5rem" }}>
      <div className="page-header">
        <h1>Admin Dashboard</h1>
        <p>Overview of all appointments and doctors</p>
      </div>

      {loading ? (
        <div className="spinner-wrap"><div className="spinner" /></div>
      ) : (
        <>
          <div className="grid-3" style={{ marginBottom: "2rem" }}>
            {statCards.map(({ label, value, color }) => (
              <div key={label} className="card">
                <div className="card-body" style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "2.5rem", fontWeight: 700, color, fontFamily: "'Playfair Display', serif" }}>{value}</div>
                  <div style={{ color: "var(--text-mid)", fontSize: "0.875rem", marginTop: "0.25rem" }}>{label}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem", flexWrap: "wrap" }}>
            <Link to="/admin/doctors" className="btn btn-primary">Manage Doctors</Link>
            <Link to="/admin/appointments" className="btn btn-outline">View All Appointments</Link>
          </div>

          {recent.length > 0 && (
            <div className="card">
              <div className="card-header">Recent Appointments</div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Patient</th>
                      <th>Doctor</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recent.map((a) => (
                      <tr key={a._id}>
                        <td>{a.patient?.name}</td>
                        <td>Dr. {a.doctor?.name}</td>
                        <td>{a.date}</td>
                        <td>{a.time}</td>
                        <td><span className={`badge badge-${a.status}`}>{a.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
