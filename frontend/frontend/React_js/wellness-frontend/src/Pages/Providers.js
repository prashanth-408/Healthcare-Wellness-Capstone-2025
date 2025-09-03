import React, { useState, useEffect } from "react";
import {
  getProviders,
  createProvider,
  updateProvider,
  deleteProvider,
} from "../services/Api";

const Providers = () => {
  const [providers, setProviders] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    specialization: "",
    password: "",
  });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProviders();
  }, []);

  const fetchProviders = async () => {
    const res = await getProviders();
    setProviders(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      if (editId) {
        await updateProvider(editId, form);
        setEditId(null);
      } else {
        await createProvider(form);
      }
      setForm({
        name: "",
        email: "",
        phone: "",
        specialization: "",
        password: "",
      });
      fetchProviders();
    } catch (err) {
      if (err.response && err.response.data) {
        setError(err.response.data);
        console.error("Backend validation error:", err.response.data);
      } else {
        setError("Submission failed. Please try again.");
        console.error(err);
      }
    }
  };

  const handleEdit = (provider) => {
    setEditId(provider.id);
    setForm({
      name: provider.name || "",
      email: provider.email || "",
      phone: provider.phone || "",
      specialization: provider.specialization || "",
      password: "", // don’t prefill for security
    });
  };

  const handleDelete = async (id) => {
    await deleteProvider(id);
    fetchProviders();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>Providers</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          maxWidth: "400px",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
          style={{ border: "1px solid #ccc", borderRadius: "6px", padding: "8px" }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          style={{ border: "1px solid #ccc", borderRadius: "6px", padding: "8px" }}
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
          style={{ border: "1px solid #ccc", borderRadius: "6px", padding: "8px" }}
        />
        <input
          type="text"
          name="specialization"
          placeholder="Specialization"
          value={form.specialization}
          onChange={handleChange}
          required
          style={{ border: "1px solid #ccc", borderRadius: "6px", padding: "8px" }}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required={!editId}
          style={{ border: "1px solid #ccc", borderRadius: "6px", padding: "8px" }}
        />
        <button
          type="submit"
          style={{
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            padding: "10px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          {editId ? "Update" : "Create"}
        </button>
      </form>

      {error && (
        <div style={{ color: "red", marginTop: "10px" }}>
          Error: {JSON.stringify(error)}
        </div>
      )}

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
        }}
      >
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>ID</th>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Name</th>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Email</th>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Phone</th>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>
              Specialization
            </th>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {providers.map((p) => (
            <tr key={p.id}>
              <td style={{ border: "1px solid #ccc", padding: "10px" }}>{p.id}</td>
              <td style={{ border: "1px solid #ccc", padding: "10px" }}>{p.name}</td>
              <td style={{ border: "1px solid #ccc", padding: "10px" }}>{p.email}</td>
              <td style={{ border: "1px solid #ccc", padding: "10px" }}>{p.phone}</td>
              <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                {p.specialization}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                <button
                  type="button"
                  onClick={() => handleEdit(p)}
                  style={{
                    marginRight: "10px",
                    padding: "6px 12px",
                    border: "1px solid #007bff",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(p.id)}
                  style={{
                    padding: "6px 12px",
                    border: "1px solid #dc3545",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Providers;
