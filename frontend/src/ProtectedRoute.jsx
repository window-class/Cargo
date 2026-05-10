import React from "react";
import { Navigate, Outlet } from "react-router";

export default function ProtectedRoute() {
  const token = localStorage.getItem("cargoToken");

  return token ? <Outlet /> : <Navigate to="/login" replace />;
}
