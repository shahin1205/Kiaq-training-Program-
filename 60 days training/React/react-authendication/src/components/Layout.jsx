import React, { useCallback } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout({ children }) {
  const { session, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = useCallback(() => {
    logout();
    navigate("/login", { replace: true });
  }, [logout, navigate]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <div className="brand">Employee Portal</div>
          <div className="welcome">Welcome, {session?.user?.name}</div>
        </div>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </header>

      <nav className="nav">
        <NavLink to="/addProduct" className={({isActive}) => isActive ? "active" : ""}>AddProduct</NavLink>
        <NavLink to="/getProduct" className={({isActive}) => isActive ? "active" : ""}>GetProduct</NavLink>
      </nav>

      <main className="content">{children}</main>
    </div>
  );
}