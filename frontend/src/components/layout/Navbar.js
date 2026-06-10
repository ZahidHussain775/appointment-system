import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-brand">
          Appoint<span>Med</span>
        </NavLink>

        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/doctors">Doctors</NavLink>

          {user ? (
            <>
              {user.role === "admin" ? (
                <>
                  <NavLink to="/admin">Dashboard</NavLink>
                  <NavLink to="/admin/doctors">Manage Doctors</NavLink>
                  <NavLink to="/admin/appointments">Appointments</NavLink>
                </>
              ) : (
                <NavLink to="/appointments">My Appointments</NavLink>
              )}
              <NavLink to="/profile">Profile</NavLink>
              <button className="btn btn-outline btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register" className="btn btn-primary btn-sm">
                Register
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
