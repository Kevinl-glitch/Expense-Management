import React from "react";
import { useNavigate } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const logoutHandler = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  const userIconClick = () => {
    if (isLoggedIn) {
      navigate("/profile");   // User Management / Profile
    } else {
      navigate("/login");
    }
  };

  return (
    <header className="header">
      {/* LOGO */}
      <div className="logo" onClick={() => navigate("/home")}>
        EXPEVO<span>.</span>
      </div>

      {/* NAVIGATION */}
      <nav className="nav-links">
        <button onClick={() => navigate("/home")}>Home</button>
        <button onClick={() => navigate("/dashboard")}>Dashboard</button>
        <button onClick={() => navigate("/reports")}>Reports</button>
        <button onClick={() => navigate("/categories")}>Categories</button>
      </nav>

      {/* USER AREA */}
      <div className="nav-actions">
        <div
          className={`user-icon ${isLoggedIn ? "logged-in" : ""}`}
          onClick={userIconClick}
          aria-label="User profile"
        >
          <span className="user-icon-inner">👤</span>
        </div>

        {isLoggedIn && (
          <button className="logout-btn" onClick={logoutHandler}>
            Logout
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
