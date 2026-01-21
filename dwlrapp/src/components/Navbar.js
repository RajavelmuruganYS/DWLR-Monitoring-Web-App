// src/components/Navbar.js
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("auth");
    navigate("/login");
  };

  const user = JSON.parse(localStorage.getItem("auth")) || {
    name: "Guest",
    avatar: "https://i.pravatar.cc/40",
  };

  return (
    <header className="navbar">
      {/* Logo */}
      <div className="navbar-logo">🌊 Groundwater Monitor</div>

      {/* Center Links */}
      <nav className="navbar-links">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
          Home
        </Link>
        <Link
          to="/dashboard"
          className={location.pathname === "/dashboard" ? "active" : ""}
        >
          Dashboard
        </Link>
        <Link
          to="/stations"
          className={location.pathname.startsWith("/stations") ? "active" : ""}
        >
          Stations
        </Link>
        <Link
          to="/analytics"
          className={location.pathname === "/analytics" ? "active" : ""}
        >
          Analytics
        </Link>
        <Link
          to="/alerts"
          className={location.pathname === "/alerts" ? "active" : ""}
        >
          Alerts
        </Link>
      </nav>

      {/* Right Section */}
      <div className="navbar-right">
        <input type="text" placeholder="Search station..." className="navbar-search" />
        <div className="navbar-profile">
          <img
            src={user.avatar}
            alt="User Avatar"
            className="navbar-avatar"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          />
          {dropdownOpen && (
            <div className="dropdown">
              <div className="dropdown-item">👤 {user.name}</div>
              <div className="dropdown-item">⚙ Settings</div>
              <div className="dropdown-item logout" onClick={handleLogout}>
                🚪 Logout
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
