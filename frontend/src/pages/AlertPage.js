import React, { useState, useEffect } from "react";
import api from "../api";

export default function AlertPage() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [location, setLocation] = useState({ lat: null, lng: null });
  const [loadingLocation, setLoadingLocation] = useState(true);

  // 📍 Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setLoadingLocation(false);
        },
        (error) => {
          console.error("Location error:", error);
          setLoadingLocation(false);
        }
      );
    } else {
      console.error("Geolocation not supported");
      setLoadingLocation(false);
    }
  }, []);

  // 🚨 Send SOS alert
  const handleSendAlert = async () => {
    try {
      const res = await api.post("/alert", {
        message,
        lat: location.lat,
        lng: location.lng,
      });

      console.log("Alert Response:", res.data);
      setStatus("success");
      setMessage("");

    } catch (err) {
      console.error("Error sending alert:", err);
      setStatus("fail");
    }
  };

  return (
    <div
      style={{
        textAlign: "center",
        padding: "30px",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <h2 style={{ color: "#0d47a1", marginBottom: "10px" }}>🚨 SmartPanic SOS</h2>

      {/* LOCATION STATUS */}
      {loadingLocation ? (
        <p style={{ color: "gray" }}>📍 Detecting your location...</p>
      ) : location.lat && location.lng ? (
        <>
          <p style={{ color: "green", marginBottom: "15px" }}>
            📍 Location detected: ({location.lat.toFixed(3)}, {location.lng.toFixed(3)})
          </p>

          {/* 🌍 MAP PREVIEW */}
          <iframe
            title="User Location"
            width="80%"
            height="300"
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              marginBottom: "20px",
            }}
            loading="lazy"
            allowFullScreen
            src={`https://www.google.com/maps?q=${location.lat},${location.lng}&z=15&output=embed`}
          ></iframe>
        </>
      ) : (
        <p style={{ color: "red" }}>⚠️ Could not detect location</p>
      )}

      {/* MESSAGE BOX */}
      <textarea
        placeholder="Enter your emergency message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={5}
        style={{
          width: "60%",
          margin: "20px 0",
          borderRadius: "10px",
          border: "1px solid #ccc",
          padding: "10px",
          fontSize: "16px",
        }}
      />

      {/* SEND ALERT BUTTON */}
      <br />
      <button
        onClick={handleSendAlert}
        disabled={!location.lat || !message}
        style={{
          background: !location.lat ? "gray" : "red",
          color: "white",
          border: "none",
          padding: "12px 25px",
          borderRadius: "8px",
          cursor: location.lat ? "pointer" : "not-allowed",
          fontSize: "18px",
          transition: "0.2s",
        }}
      >
        Send SOS Alert
      </button>

      {/* STATUS MESSAGE */}
      {status === "success" && (
        <p style={{ color: "green", marginTop: "15px" }}>
          ✅ Alert sent successfully!
        </p>
      )}
      {status === "fail" && (
        <p style={{ color: "red", marginTop: "15px" }}>
          ❌ Failed to send alert
        </p>
      )}
    </div>
  );
}