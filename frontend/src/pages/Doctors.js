import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getDoctors } from "../services/api";

export default function Doctors() {
  const [searchParams] = useSearchParams();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState(searchParams.get("specialization") || "");
  const [filter, setFilter] = useState(searchParams.get("specialization") || "");

  const fetchDoctors = async (params = {}) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await getDoctors(params);
      setDoctors(data.data);
    } catch {
      setError("Failed to load doctors. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors(filter ? { search: filter } : {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDoctors(search ? { search } : {});
    setFilter(search);
  };

  const handleClear = () => {
    setSearch("");
    setFilter("");
    fetchDoctors();
  };

  return (
    <div className="container" style={{ padding: "2rem 1.5rem" }}>
      <div className="page-header">
        <h1>Our Doctors</h1>
        <p>Find and book an appointment with top specialists</p>
      </div>

      {/* Search bar */}
      <form onSubmit={handleSearch} style={{ display: "flex", gap: "0.75rem", marginBottom: "2rem", flexWrap: "wrap" }}>
        <input
          className="form-control"
          style={{ flex: 1, minWidth: 220 }}
          type="text"
          placeholder="Search by name or specialization…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">Search</button>
        {filter && <button type="button" className="btn btn-ghost" onClick={handleClear}>Clear</button>}
      </form>

      {loading ? (
        <div className="spinner-wrap"><div className="spinner" /></div>
      ) : error ? (
        <div className="alert alert-error">{error}</div>
      ) : doctors.length === 0 ? (
        <div className="empty-state">
          <h3>No doctors found</h3>
          <p>Try a different search term</p>
        </div>
      ) : (
        <div className="grid-2">
          {doctors.map((doc) => (
            <div key={doc._id} className="card">
              <div className="card-body">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
                  <div>
                    <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.05rem", fontWeight: 700 }}>Dr. {doc.name}</h3>
                    <span style={{ display: "inline-block", background: "var(--primary-light)", color: "var(--primary)", fontSize: "0.78rem", fontWeight: 600, padding: "0.2rem 0.6rem", borderRadius: 99, marginTop: "0.3rem" }}>
                      {doc.specialization}
                    </span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontWeight: 700, color: "var(--accent)", fontSize: "1.05rem" }}>Rs. {doc.fee}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-light)" }}>per visit</div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "1rem", fontSize: "0.8rem", color: "var(--text-mid)", marginBottom: "1rem" }}>
                  <span>⏱ {doc.experience} yrs exp.</span>
                  <span>📞 {doc.phone}</span>
                </div>

                {doc.bio && <p style={{ fontSize: "0.85rem", color: "var(--text-mid)", marginBottom: "1rem", lineClamp: 2 }}>{doc.bio}</p>}

                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <Link to={`/doctors/${doc._id}`} className="btn btn-outline btn-sm">View Profile</Link>
                  <Link to={`/book/${doc._id}`} className="btn btn-primary btn-sm">Book Appointment</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
