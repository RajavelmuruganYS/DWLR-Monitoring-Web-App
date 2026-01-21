// src/components/Sidebar.js
import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/Sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      {/* App Logo */}
    

      {/* Navigation */}
      <nav className="sidebar-nav">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/stations">Stations</NavLink>
        <NavLink to="/analytics">Analytics</NavLink>
        <NavLink to="/map">Map</NavLink>
        <NavLink to="/reports">Reports</NavLink>
        <NavLink to="/alerts">Alerts</NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </nav>
    </div>
  );
}
