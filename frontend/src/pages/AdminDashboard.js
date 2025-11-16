import React, { useEffect, useState } from "react";
import api from "../api";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);

  const token = localStorage.getItem("token");

  // Fetch all users
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await api.get("/admin/users", {
      headers: { "x-auth-token": token }
    });
    setUsers(res.data);
  };

  const deleteUser = async (id) => {
    await api.delete(`/admin/user/${id}`, {
      headers: { "x-auth-token": token }
    });
    fetchUsers();
  };

  const promoteUser = async (id) => {
    await api.put(`/admin/promote/${id}`, {}, {
      headers: { "x-auth-token": token }
    });
    fetchUsers();
  };

  const demoteUser = async (id) => {
    await api.put(`/admin/demote/${id}`, {}, {
      headers: { "x-auth-token": token }
    });
    fetchUsers();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Dashboard</h2>
      <p>Manage all users</p>

      <table border="1" width="100%" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>

              <td>
                <button onClick={() => deleteUser(u._id)} style={{ marginRight: "10px" }}>
                  Delete
                </button>

                {u.role === "user" ? (
                  <button onClick={() => promoteUser(u._id)}>
                    Promote to Admin
                  </button>
                ) : (
                  <button onClick={() => demoteUser(u._id)}>
                    Remove Admin
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
