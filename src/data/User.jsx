import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./User.css";

const User = ({ name = "User", email = "" }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const logoutHandler = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  // close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="user-wrapper" ref={dropdownRef}>
      <div className="user-card" onClick={() => setOpen(!open)}>
        <div className="user-avatar">{name.charAt(0).toUpperCase()}</div>

        <div className="user-info">
          <h4>{name}</h4>
          <p>{email}</p>
        </div>
      </div>

      {open && (
        <div className="user-dropdown">
          <button onClick={() => navigate("/profile")}>Profile</button>
          <button onClick={() => navigate("/settings")}>Settings</button>
          <button onClick={() => navigate("/privacy")}>Privacy</button>
          <hr />
          <button className="logout" onClick={logoutHandler}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default User;
