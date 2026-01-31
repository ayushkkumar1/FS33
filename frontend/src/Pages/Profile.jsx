import React, { useState, useEffect } from "react";
import api from "../api/axios";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProfile = async () => {
    try {
      const res = await api.get("/api/auth/me");
      setUser(res.data.data);
      setError(null);
    } catch (error) {
      console.error("Profile fetch error:", error);
      setError("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-200 via-white to-sky-100 flex items-center justify-center p-6">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-sky-300 border-t-sky-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sky-600 text-lg font-medium">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-200 via-white to-sky-100 flex items-center justify-center p-6">
        <div className="text-center text-red-600">
          <h2 className="text-xl font-bold mb-4">{error}</h2>
          <button
            onClick={fetchProfile}
            className="bg-sky-500 text-white px-6 py-3 rounded-xl hover:bg-sky-600 transition-all duration-200"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-sky-200 via-white to-sky-100 py-8">
      <div className="max-w-2xl  mx-auto p-6">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-gradient-to-tr from-sky-400 to-sky-600 rounded-full flex items-center justify-center">
              <span className="text-3xl font-bold text-white">
                {user?.name?.charAt(0)?.toUpperCase() || "U"}
              </span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-sky-700">{user?.name}</h1>
              <p className="text-sky-600 font-medium">{user?.email}</p>
              <span className="inline-block bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full mt-2">
                Verified ✓
              </span>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <div className="text-center">
          <button
            onClick={async () => {
              try {
                await api.post("/api/auth/logout");
              } catch (err) {
                console.log("Logout error:", err);
              }
              window.location.href = "/login";
            }}
            className="bg-red-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:bg-red-700 transition-all duration-200"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;