import React, { useState, useEffect } from "react";
import axios from "axios";
import "./index.css";

const App = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        // Ensure your backend is running on port 3000 and has CORS enabled
        const response = await axios.get("http://localhost:3000/user");
        setUserData(response.data);
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return <div className="loading-text">Fetching profile...</div>;
  }

  if (!userData) {
    return <div className="loading-text">User data unavailable.</div>;
  }

  return (
    <div className="card">
      <div className="card-header">
        <div className="avatar">
          {userData.user ? userData.user.charAt(0) : "U"}
        </div>
      </div>

      <div className="card-body">
        <h2 className="user-name">{userData.user}</h2>
        <p className="user-role">Verified User</p>

        <div className="info-group">
          <div className="info-row">
            <span className="info-label">Mobile</span>
            <span className="info-value">{userData.mobile}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Email</span>
            <span className="info-value">{userData.email}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
