import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import AddEditQuestion from "./pages/AddEditQuestion";
import Survey from "./pages/Survey";
import ViewResponses from "./pages/ViewResponses";
import Confirmation from "./pages/Confirmation";

function RequireAuth({ children, role }) {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");
  if (!token) return <Navigate to="/login" />;
  if (role && userRole !== role) return <Navigate to="/login" />;
  return children;
}

export default function App() {
  return (
    <div className="container">
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/survey"
          element={
            <RequireAuth role="user">
              <Survey />
            </RequireAuth>
          }
        />

        <Route
          path="/confirmation"
          element={
            <RequireAuth>
              <Confirmation />
            </RequireAuth>
          }
        />

        <Route
          path="/admin"
          element={
            <RequireAuth role="admin">
              <AdminDashboard />
            </RequireAuth>
          }
        />
        <Route
          path="/admin/add"
          element={
            <RequireAuth role="admin">
              <AddEditQuestion />
            </RequireAuth>
          }
        />
        <Route
          path="/admin/edit/:id"
          element={
            <RequireAuth role="admin">
              <AddEditQuestion editMode />
            </RequireAuth>
          }
        />
        <Route
          path="/admin/responses"
          element={
            <RequireAuth role="admin">
              <ViewResponses />
            </RequireAuth>
          }
        />
      </Routes>
    </div>
  );
}
