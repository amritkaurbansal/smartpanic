import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AlertPage from "./pages/AlertPage";
import LoginPage from "./pages/LoginPage";
import Register from "./pages/Register";
import HistoryPage from "./pages/HistoryPage";
import { requestFCMToken } from "./firebase";

import AdminRoute from "./components/AdminRoute";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  useEffect(() => {
    requestFCMToken();
  }, []);

  return (
    <div className="App">
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/alert" element={<AlertPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<Register />} />
          <Route path="/history" element={<HistoryPage />} />

          {/* 🔐 ADMIN PROTECTED ROUTE */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />

        </Routes>
      </Router>
    </div>
  );
}

export default App;
