import React, { useState } from 'react';
import api from "../api/axios";

const Verify = () => {
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");

  const resend = async () => {
    setSending(true);
    setMessage("");
    try {
      await api.post("/api/auth/resend-verification");
      setMessage("Verification email sent. Check your inbox.");
    } catch (err) {
      setMessage("Couldn't resend email. Try again later.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-sky-50 to-white p-6">
      <div className="bg-white p-8 rounded-xl shadow-md w-96 text-center">
        <h1 className="text-2xl font-bold mb-4 text-sky-700">Verify Your Email</h1>
        <p className="text-sky-600 mb-6">
          Please verify your email address to continue. Check your inbox and click the verification link.
        </p>
        {message && <div className="mb-4 text-sm text-sky-700">{message}</div>}
        <button onClick={resend} disabled={sending} className="bg-sky-500 disabled:opacity-60 text-white px-4 py-2 rounded hover:bg-sky-600 transition">
          {sending ? "Sending..." : "Resend Email"}
        </button>
      </div>
    </div>
  );
};

export default Verify;