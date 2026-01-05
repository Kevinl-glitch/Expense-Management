import React from "react";
import "./Profile.css";

const Profile = () => {
  // mock data – replace with backend later
  const user = {
    name: "Kevin Lakhtaria",
    email: "kevin@example.com",
    role: "Member",
    status: "Active",
    joinedAt: "15 Aug 2024",
    lastLogin: "31 Dec 2025, 9:42 PM",
  };

  return (
    <div className="profile-page">
      <h1 className="profile-title">User Profile</h1>

      <div className="profile-card">
        <div className="profile-row">
          <span className="label">Name</span>
          <span className="value">{user.name}</span>
        </div>

        <div className="profile-row">
          <span className="label">Email</span>
          <span className="value">{user.email}</span>
        </div>

        <div className="profile-row">
          <span className="label">Role</span>
          <span className={`badge ${user.role.toLowerCase()}`}>
            {user.role}
          </span>
        </div>

        <div className="profile-row">
          <span className="label">Status</span>
          <span
            className={`status ${
              user.status === "Active" ? "active" : "disabled"
            }`}
          >
            {user.status}
          </span>
        </div>

        <div className="profile-row">
          <span className="label">Joined</span>
          <span className="value">{user.joinedAt}</span>
        </div>

        <div className="profile-row">
          <span className="label">Last Login</span>
          <span className="value">{user.lastLogin}</span>
        </div>

        <div className="profile-actions">
          <button className="btn-outline">
            Change Password
          </button>

          <button className="btn-danger">
            Deactivate Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
