import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

const VerifyEmail = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const verifyEmail = async () => {
      if (token) {
        try {
          const res = await api.get(`/api/auth/verify-email/${token}`);
          if (res?.data?.success) {
            setStatus("success");
            setTimeout(() => navigate("/login"), 3000);
          } else {
            setStatus("error");
          }
        } catch (error) {
          console.error("Verification error:", error);
          setStatus("error");
        }
      } else {
        setStatus("error");
      }
    };

    verifyEmail();
  }, [token, navigate]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-200 via-white to-sky-100 flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-sm w-full text-center">
          <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="w-10 h-10 border-4 border-sky-200 border-t-sky-500 rounded-full animate-spin"></div>
          </div>
          <h2 className="text-xl font-semibold text-sky-700 mb-2">
            Verifying...
          </h2>
          <p className="text-sky-600">Please wait a moment</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-200 via-white to-sky-100 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-sm w-full text-center">
        {status === "success" ? (
          <>
            <div className="w-20 h-20 bg-gradient-to-tr from-sky-100 to-white rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-12 h-12 text-sky-600 font-bold text-4xl">✓</div>
            </div>
            <h2 className="text-2xl font-bold text-sky-700 mb-4">Verified!</h2>
            <p className="text-sky-600 mb-6">Your email has been successfully verified.</p>
            <Link
              to="/login"
              className="block w-full bg-sky-500 text-white py-3 px-4 rounded-xl font-medium hover:bg-sky-600 transition-colors duration-300"
            >
              Go to Login
            </Link>
          </>
        ) : (
          <>
            <div className="w-20 h-20 bg-gradient-to-tr from-red-100 to-white rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-12 h-12 text-red-600 font-bold text-4xl">✕</div>
            </div>
            <h2 className="text-2xl font-bold text-red-600 mb-4">Failed</h2>
            <p className="text-red-500 mb-6">Invalid or expired link</p>
            <Link
              to="/register"
              className="block w-full bg-red-500 text-white py-3 px-4 rounded-xl font-medium hover:bg-red-600 transition-colors duration-300"
            >
              Try Again
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;