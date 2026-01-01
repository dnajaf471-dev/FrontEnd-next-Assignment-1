 import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const userJSON = localStorage.getItem("user");

  if (!token || !userJSON) {
    return <Navigate to="/" replace />;
  }

  try {
    const user = JSON.parse(userJSON);
    if (user.role !== "clinicAdmin") {
      // non-admin users can't access this route
      return <Navigate to="/" replace />;
    }
  } catch {
    return <Navigate to="/" replace />;
  }

  return children;
}
