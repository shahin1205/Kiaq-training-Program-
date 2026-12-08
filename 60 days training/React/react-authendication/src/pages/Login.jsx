import React, { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import '../css/login.css'
export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  useEffect(() => {
    setError("");
  }, [email, password]);

  if (isAuthenticated) return <Navigate to="/addProduct" replace />;

  const from = location.state?.from?.pathname || "/addProduct";

  function submit(e) {
    e.preventDefault();
    const result = login(email.trim(), password);
    if (result.success) navigate(from, { replace: true });
    else setError(result.message);
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="logo">EP</div>
        <h1>Product Portal</h1>
        {/* <p className="muted">Sign in to manage employee information.</p> */}

        <form onSubmit={submit} className="form">
          <label>Email
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </label>
          <label>Password
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </label>
          {error && <div className="error">{error}</div>}
          <button className="primary-btn" type="submit">Login</button>
        </form>

        <div className="demo-box">
          <strong>Demo credentials</strong>
          <span>admin@example.com</span>
          <span>admin123</span>
        </div>
      </div>
    </div>
  );
}