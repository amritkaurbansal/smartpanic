import React from "react";
import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const userData = JSON.parse(localStorage.getItem("user"));

  if (!userData || userData.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}
