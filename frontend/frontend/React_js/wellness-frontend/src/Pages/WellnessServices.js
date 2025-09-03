import React, { useState, useEffect } from "react";
import {
  getWellnessServices,
  createWellnessService,
  updateWellnessService,
  deleteWellnessService,
} from "../services/Api";

const WellnessServices = () => {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({
    serviceName: "",
    description: "",
    duration: "",
    fee: "",
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    const res = await getWellnessServices();
    setServices(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: form.serviceName,
      description: form.description,
      duration: form.duration,
      fee: form.fee,
    };
    if (editId) {
      await updateWellnessService(editId, payload);
      setEditId(null);
    } else {
      await createWellnessService(payload);
    }
    setForm({
      serviceName: "",
      description: "",
      duration: "",
      fee: "",
    });
    fetchServices();
  };

  const handleEdit = (service) => {
    setEditId(service.id);
    setForm({
      serviceName: service.name || "",
      description: service.description || "",
      duration: service.duration || "",
      fee: service.fee || "",
    });
  };

  const handleDelete = async (id) => {
    await deleteWellnessService(id);
    fetchServices();
  };

  return (
    <div className="container">
      <h2 className="title">Wellness Services</h2>

      {/* Form Section */}
      <form onSubmit={handleSubmit} className="form-container">
        <input
          type="text"
          name="serviceName"
          placeholder="Service Name"
          value={form.serviceName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="duration"
          placeholder="Duration (days/weeks)"
          value={form.duration}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          step="0.01"
          name="fee"
          placeholder="Fee"
          value={form.fee}
          onChange={handleChange}
          required
        />
        <button type="submit" className="btn-submit">
          {editId ? "Update" : "Create"}
        </button>
      </form>

      {/* Table Section */}
      <table className="styled-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Service Name</th>
            <th>Description</th>
            <th>Duration</th>
            <th>Fee</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {services.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.description}</td>
              <td>{s.duration}</td>
              <td>{s.fee}</td>
              <td>
                <button
                  type="button"
                  className="btn-edit"
                  onClick={() => handleEdit(s)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn-delete"
                  onClick={() => handleDelete(s.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Styling */}
      <style>{`
        .container {
          max-width: 900px;
          margin: 30px auto;
          padding: 20px;
        }
        .title {
          text-align: center;
          color: #0d6efd;
          margin-bottom: 20px;
        }
        .form-container {
          display: flex;
          gap: 10px;
          margin-bottom: 25px;
          flex-wrap: wrap;
        }
        .form-container input {
          flex: 1;
          padding: 8px 12px;
          border: 1px solid #ddd;
          border-radius: 5px;
        }
        .btn-submit {
          background: #0d6efd;
          color: white;
          padding: 8px 15px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          transition: 0.3s;
        }
        .btn-submit:hover {
          background: #0b5ed7;
        }
        .styled-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
          font-size: 0.95rem;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
          border-radius: 8px;
          overflow: hidden;
        }
        .styled-table th, .styled-table td {
          border: 1px solid #dee2e6;
          padding: 12px 15px;
          text-align: center;
        }
        .styled-table th {
          background: #0d6efd;
          color: white;
        }
        .styled-table tr:nth-child(even) {
          background: #f8f9fa;
        }
        .styled-table tr:hover {
          background: #e9f2ff;
          transition: background 0.3s;
        }
        .btn-edit {
          background: #ffc107;
          border: none;
          padding: 6px 12px;
          margin-right: 5px;
          border-radius: 4px;
          cursor: pointer;
        }
        .btn-edit:hover {
          background: #e0a800;
        }
        .btn-delete {
          background: #dc3545;
          border: none;
          padding: 6px 12px;
          border-radius: 4px;
          cursor: pointer;
          color: white;
        }
        .btn-delete:hover {
          background: #c82333;
        }
      `}</style>
    </div>
  );
};

export default WellnessServices;
