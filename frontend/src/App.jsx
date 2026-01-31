import { Routes, Route, Navigate } from "react-router-dom";

import Register from "./Pages/Register";
import Login from "./Pages/Login";
import VerifyEmail from "./Pages/VerifyEmail";
import Verify from "./Pages/Verify";
import Profile from "./Pages/Profile";
import ProtectedRoute from "./components/ProtectedRoutes";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/verify" element={<Verify />} />
      <Route path="/verify-email/:token" element={<VerifyEmail />} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
    </Routes>
  );
}

export default App;
