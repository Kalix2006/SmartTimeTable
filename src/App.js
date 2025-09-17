import React, { useContext } from "react";
import { UserProvider, UserContext } from "./contexts/UserContext";
import Auth from "./components/Auth";
import AdminDashboard from "./components/AdminDashboard";
import UserDashboard from "./components/UserDashboard";

function AppContent() {
  const { user, role, logout, loading } = useContext(UserContext);

  if (loading) return <p className="text-center mt-5">Loading...</p>;
  if (!user) return <Auth />;

  return (
    <div className="container mt-3">
      <nav className="navbar navbar-expand-lg navbar-light bg-light mb-3 rounded shadow-sm">
        <span className="navbar-brand">SmartTimeTable</span>
        <div className="ms-auto">
          <span className="me-3">Hello, {user.email}</span>
          <button className="btn btn-outline-danger" onClick={logout}>
            Logout
          </button>
        </div>
      </nav>

      {role === "admin" && <AdminDashboard />}
      {role === "user" && <UserDashboard />}
    </div>
  );
}

export default function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}

