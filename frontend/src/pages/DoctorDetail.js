import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getDoctorById } from "../services/api";

export default function DoctorDetail() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getDoctorById(id);
        setDoctor(data.data);
      } catch {
        setError("Doctor not found.");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;
  if (error) return <div className="container" style={{ padding: "2rem" }}><div className="alert alert-error">{error}</div></div>;
  if (!doctor) return null;

  return (
    <div className="container" style={{ padding: "2rem 1.5rem", maxWidth: 750 }}>
      <Link to="/doctors" style={{ color: "var(--text-mid)", fontSize: "0.875rem", display: "inline-flex", alignItems: "center", gap: "0.3rem", marginBottom: "1.5rem" }}>
        ← Back to Doctors
      </Link>

      <div className="card">
        <div className="card-body" style={{ padding: "2rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
            <div>
              <h1 style={{ fontSize: "1.8rem", marginBottom: "0.5rem" }}>Dr. {doctor.name}</h1>
              <span style={{ background: "var(--primary-light)", color: "var(--primary)", fontWeight: 600, padding: "0.3rem 1rem", borderRadius: 99, fontSize: "0.875rem" }}>
                {doctor.specialization}
              </span>
            </div>
            <Link to={`/book/${doctor._id}`} className="btn btn-primary">
              Book Appointment
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
            {[
              ["Experience", `${doctor.experience} years`],
              ["Consultation Fee", `Rs. ${doctor.fee}`],
              ["Phone", doctor.phone],
              ["Email", doctor.email],
            ].map(([label, val]) => (
              <div key={label} style={{ background: "var(--bg)", borderRadius: "var(--radius-sm)", padding: "1rem" }}>
                <div style={{ fontSize: "0.75rem", color: "var(--text-light)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.3rem" }}>{label}</div>
                <div style={{ fontWeight: 600, color: "var(--text-dark)", fontSize: "0.9rem" }}>{val}</div>
              </div>
            ))}
          </div>

          {doctor.bio && (
            <div style={{ marginBottom: "1.5rem" }}>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1rem", marginBottom: "0.5rem" }}>About</h3>
              <p style={{ color: "var(--text-mid)", lineHeight: 1.7 }}>{doctor.bio}</p>
            </div>
          )}

          <div>
            <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1rem", marginBottom: "0.75rem" }}>Available Days</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {doctor.availableDays.map((day) => (
                <span key={day} style={{ background: "var(--accent-light)", color: "#00875a", padding: "0.3rem 0.75rem", borderRadius: 99, fontSize: "0.8rem", fontWeight: 600 }}>
                  {day}
                </span>
              ))}
            </div>
            <p style={{ marginTop: "0.75rem", fontSize: "0.875rem", color: "var(--text-mid)" }}>
              Hours: {doctor.availableTimeStart} – {doctor.availableTimeEnd}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
