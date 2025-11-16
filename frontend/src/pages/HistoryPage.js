import React, { useEffect, useState } from "react";
import api from "../api";

export default function HistoryPage() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get("/alert/history", {
          headers: { "x-auth-token": token },
        });
        setAlerts(res.data);
      } catch (err) {
        console.error("Error fetching alerts:", err);
      }
    };
    fetchAlerts();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🧾 Alert History</h2>
      {alerts.length === 0 ? (
        <p>No alerts found.</p>
      ) : (
        <ul>
          {alerts.map((alert) => (
            <li key={alert._id}>
              <strong>{alert.message}</strong> —{" "}
              {new Date(alert.createdAt).toLocaleString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}