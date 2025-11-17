import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";
import { ToastContext } from "../context/ToastContext.jsx";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { show } = useContext(ToastContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    show("Logged out", "info");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">SmartCompany</Link>
      </div>
      <div className="nav-right">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/about">About</Link>
        {user ? (
          <>
            <span className="user-badge">Hi, {user.name}</span>
            <button className="btn-link" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}
