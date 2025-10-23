import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <div className="header">
      <div>
        <h2 style={{ color: "#ff3b8c", margin: 0 }}>PinkSurvey</h2>
        <div className="small-muted">Simple online survey</div>
      </div>
      <div className="nav">
        {!token && (
          <>
            <Link to="/login" className="btn secondary">
              Login
            </Link>
            <Link to="/register" className="btn secondary">
              Register
            </Link>
          </>
        )}
        {token && role === "user" && (
          <>
            <Link to="/survey" className="btn secondary">
              Take Survey
            </Link>
          </>
        )}
        {token && role === "admin" && (
          <>
            <Link to="/admin" className="btn secondary">
              Admin
            </Link>
          </>
        )}
        {token && (
          <button onClick={logout} className="btn">
            Logout
          </button>
        )}
      </div>
    </div>
  );
}
