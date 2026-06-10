import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const specializations = [
  { icon: "🫀", label: "Cardiology" },
  { icon: "🧠", label: "Neurology" },
  { icon: "🦷", label: "Dentistry" },
  { icon: "👁️", label: "Ophthalmology" },
  { icon: "🦴", label: "Orthopedics" },
  { icon: "👶", label: "Pediatrics" },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero */}
      <section style={{
        background: "linear-gradient(135deg, #1a6cf6 0%, #1455c5 60%, #0f3d9e 100%)",
        color: "white", padding: "5rem 1.5rem", textAlign: "center"
      }}>
        <div className="container" style={{ maxWidth: 700 }}>
          <p style={{ fontSize: "0.85rem", letterSpacing: "0.15em", textTransform: "uppercase", opacity: 0.8, marginBottom: "1rem", fontWeight: 600 }}>
            Online Healthcare Booking
          </p>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", lineHeight: 1.2, marginBottom: "1.25rem", fontFamily: "'Playfair Display', serif" }}>
            Book Your Doctor Appointment Instantly
          </h1>
          <p style={{ fontSize: "1.1rem", opacity: 0.85, marginBottom: "2rem", lineHeight: 1.7 }}>
            Connect with top specialists, choose your slot, and manage your health — all in one place.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/doctors" className="btn" style={{ background: "white", color: "#1a6cf6", fontSize: "1rem", padding: "0.75rem 2rem" }}>
              Find a Doctor
            </Link>
            {!user && (
              <Link to="/register" className="btn" style={{ background: "rgba(255,255,255,0.15)", color: "white", border: "2px solid rgba(255,255,255,0.5)", fontSize: "1rem", padding: "0.75rem 2rem" }}>
                Get Started Free
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: "white", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", textAlign: "center", padding: "2rem 0" }}>
            {[["50+", "Specialist Doctors"], ["1,200+", "Appointments Booked"], ["10+", "Specializations"], ["98%", "Patient Satisfaction"]].map(([num, label]) => (
              <div key={label} style={{ padding: "1rem" }}>
                <div style={{ fontSize: "2rem", fontWeight: 700, color: "var(--primary)", fontFamily: "'Playfair Display', serif" }}>{num}</div>
                <div style={{ fontSize: "0.85rem", color: "var(--text-mid)", marginTop: "0.25rem" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section style={{ padding: "4rem 1.5rem" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <h2 style={{ fontSize: "1.8rem" }}>Browse by Specialization</h2>
            <p style={{ color: "var(--text-mid)", marginTop: "0.5rem" }}>Find the right doctor for your needs</p>
          </div>
          <div className="grid-3">
            {specializations.map(({ icon, label }) => (
              <Link to={`/doctors?specialization=${label}`} key={label} className="card" style={{ textAlign: "center", padding: "1.75rem", cursor: "pointer", transition: "all 0.2s" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>{icon}</div>
                <div style={{ fontWeight: 600, color: "var(--text-dark)" }}>{label}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ background: "var(--primary-light)", padding: "4rem 1.5rem" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <h2 style={{ fontSize: "1.8rem" }}>How It Works</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2rem" }}>
            {[
              ["1", "Create Account", "Register in seconds — no paperwork needed."],
              ["2", "Find a Doctor", "Search by specialization or browse our directory."],
              ["3", "Book a Slot", "Pick a date and time that works for you."],
              ["4", "Get Confirmed", "Receive instant booking confirmation."],
            ].map(([step, title, desc]) => (
              <div key={step} style={{ textAlign: "center" }}>
                <div style={{
                  width: 48, height: 48, borderRadius: "50%", background: "var(--primary)",
                  color: "white", fontWeight: 700, fontSize: "1.1rem",
                  display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem"
                }}>{step}</div>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1rem", marginBottom: "0.4rem" }}>{title}</h3>
                <p style={{ color: "var(--text-mid)", fontSize: "0.875rem" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      {!user && (
        <section style={{ background: "var(--accent)", padding: "3.5rem 1.5rem", textAlign: "center" }}>
          <h2 style={{ color: "white", fontSize: "1.8rem", marginBottom: "0.75rem" }}>Ready to Get Started?</h2>
          <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "1.75rem" }}>Join thousands of patients who manage their health with AppointMed.</p>
          <Link to="/register" className="btn" style={{ background: "white", color: "var(--accent)", fontSize: "1rem", padding: "0.8rem 2.5rem" }}>
            Create Free Account
          </Link>
        </section>
      )}

      <footer style={{ background: "var(--text-dark)", color: "rgba(255,255,255,0.6)", textAlign: "center", padding: "1.5rem" }}>
        <p style={{ fontSize: "0.85rem" }}>© 2024 AppointMed. Built with React, Express & MongoDB.</p>
      </footer>
    </div>
  );
}
