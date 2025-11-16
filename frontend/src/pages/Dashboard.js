// frontend/src/pages/Dashboard.js
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleSendAlert = () => navigate("/alert");
  const handleViewHistory = () => navigate("/history");

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8f9fa, #e3f2fd)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Poppins', sans-serif",
        color: "#222",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "50px 60px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          textAlign: "center",
          width: "90%",
          maxWidth: "650px",
        }}
      >
        <h1
          style={{
            fontSize: "2.4rem",
            marginBottom: "10px",
            color: "#0d47a1",
            fontWeight: "600",
          }}
        >
          🚨 Welcome to <span style={{ color: "#1976d2" }}>SmartPanic</span>
        </h1>

        <p
          style={{
            fontSize: "1.1rem",
            color: "#555",
            marginBottom: "40px",
            lineHeight: "1.7",
          }}
        >
          A reliable SOS alert system that instantly notifies your trusted contacts
          during emergencies.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={handleSendAlert}
            style={{
              background: "linear-gradient(90deg, #ff1744, #d50000)",
              color: "white",
              border: "none",
              padding: "15px 30px",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: "bold",
              minWidth: "180px",
            }}
          >
            🚨 Send SOS Alert
          </button>

          <button
            onClick={handleViewHistory}
            style={{
              background: "linear-gradient(90deg, #1e88e5, #0d47a1)",
              color: "white",
              border: "none",
              padding: "15px 30px",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: "bold",
              minWidth: "180px",
            }}
          >
            📜 View Alert History
          </button>
        </div>
      </div>
    </div>
  );
}