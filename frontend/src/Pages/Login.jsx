import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError("Please enter both email and password.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await api.post("/api/auth/login", formData);
      if (res.status === 200) navigate("/profile");
    } catch (err) {
      const msg = err?.response?.data?.message || err.message || "Login failed";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-300 via-indigo-300 to-teal-300 p-6">

      {/* Outer Glass Panel */}
      <div className="w-full max-w-5xl bg-white/20 backdrop-blur-3xl shadow-2xl rounded-3xl border border-white/30 p-10 grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* LEFT SIDE PANEL */}
        <div className="flex flex-col justify-center rounded-3xl bg-gradient-to-br from-yellow-200 via-green-200 to-blue-400 p-10 shadow-lg text-white">
          <h1 className="text-4xl font-extrabold drop-shadow-lg">Welcome Back!</h1>
          <p className="mt-4 opacity-90 max-w-xs">
            To keep connected with us, please login with your personal information.
          </p>
        </div>

        {/* RIGHT SIDE LOGIN CARD */}
        <div className="bg-white/30 backdrop-blur-2xl border border-white/40 shadow-xl rounded-3xl p-10">

          <h2 className="text-3xl font-bold text-gray-800 text-center">Login</h2>
          <p className="text-center text-gray-600 text-sm mt-1 mb-6">Sign in to your account</p>

          {error && (
            <div className="mb-4 bg-red-500/20 text-red-700 border border-red-300 p-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* EMAIL */}
            <div>
              <div className="relative">
                <input
                  type="text"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Username / Email"
                  className="w-full px-4 py-3 pl-12 bg-white/70 border border-gray-300 rounded-full shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
                />
                <span className="absolute left-4 top-3.5 text-gray-500 text-xl">👤</span>
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                  className="w-full px-4 py-3 pl-12 bg-white/70 border border-gray-300 rounded-full shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
                />
                <span className="absolute left-4 top-3.5 text-gray-500 text-xl">🔒</span>

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {/* OPTIONS */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-700">
                <input type="checkbox" className="w-4 h-4" />
                Remember me
              </label>

              <button type="button" className="text-blue-700 hover:underline">
                Forgot password?
              </button>
            </div>

            {/* SIGN IN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 text-white font-bold shadow-md hover:opacity-90 transition disabled:opacity-60"
            >
              {loading ? "Loading..." : "SIGN IN"}
            </button>
          </form>

          <p className="text-center text-sm mt-6 text-gray-700">
            Don’t have an account?{" "}
            <Link to="/register" className="font-semibold text-blue-700 hover:underline">
              Sign Up
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;
