import React, { useEffect, useState } from "react";
import {
  getEnrollments,
  createEnrollment,
  updateEnrollment,
  deleteEnrollment,
  getAllPatients,
  getWellnessServices,
} from "../services/Api";

const EnrollmentsCRUD = () => {
  // Data state
  const [enrollments, setEnrollments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [services, setServices] = useState([]);

  // Form state
  const [form, setForm] = useState({
    id: null,
    patientId: "",
    serviceId: "",
    startDate: "",
    endDate: "",
    progress: 0,
  });

  // UI state
  const [loading, setLoading] = useState(false);
  const [loadingEnrollments, setLoadingEnrollments] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Fetch initial data
  useEffect(() => {
    const fetchInitialData = async () => {
      setLoadingEnrollments(true);
      try {
        const [enrRes, patRes, serRes] = await Promise.all([
          getEnrollments(),
          getAllPatients(),
          getWellnessServices(),
        ]);
        setEnrollments(enrRes.data);
        setPatients(patRes.data);
        setServices(serRes.data);
      } catch (err) {
        setError("Failed to load data.");
        console.error(err);
      } finally {
        setLoadingEnrollments(false);
      }
    };
    fetchInitialData();
  }, []);

  const clearForm = () => {
    setForm({
      id: null,
      patientId: "",
      serviceId: "",
      startDate: "",
      endDate: "",
      progress: 0,
    });
    setError(null);
    setSuccess(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "progress" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const payload = {
        patientId: Number(form.patientId),
        serviceId: Number(form.serviceId),
        startDate: form.startDate,
        endDate: form.endDate,
        progress: form.progress,
      };

      if (form.id) {
        await updateEnrollment(form.id, payload);
        setSuccess("Enrollment updated successfully!");
      } else {
        await createEnrollment(payload);
        setSuccess("Enrollment created successfully!");
      }

      clearForm();
      // Refresh enrollments list
      const res = await getEnrollments();
      setEnrollments(res.data);
    } catch (err) {
      setError("Failed to save enrollment.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (enroll) => {
    setForm({
      id: enroll.id,
      patientId: enroll.patientId || "",
      serviceId: enroll.serviceId || "",
      startDate: enroll.startDate || "",
      endDate: enroll.endDate || "",
      progress: enroll.progress || 0,
    });
    setError(null);
    setSuccess(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete this enrollment?")) return;
    setLoading(true);
    try {
      await deleteEnrollment(id);
      setSuccess("Enrollment deleted.");
      if (form.id === id) clearForm();
      const res = await getEnrollments();
      setEnrollments(res.data);
    } catch (err) {
      setError("Failed to delete enrollment.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2>{form.id ? "Edit Enrollment" : "New Enrollment"}</h2>
      <form onSubmit={handleSubmit} className="form-box">
        <label>
          Patient:
          <select
            name="patientId"
            value={form.patientId}
            onChange={handleChange}
            required
          >
            <option value="">Select patient</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.email})
              </option>
            ))}
          </select>
        </label>

        <label>
          Wellness Service:
          <select
            name="serviceId"
            value={form.serviceId}
            onChange={handleChange}
            required
          >
            <option value="">Select service</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Start Date:
          <input
            type="date"
            name="startDate"
            value={form.startDate}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          End Date:
          <input
            type="date"
            name="endDate"
            value={form.endDate}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Progress (%):
          <input
            type="number"
            name="progress"
            min="0"
            max="100"
            value={form.progress}
            onChange={handleChange}
            required
          />
        </label>

        <div className="button-group">
          <button type="submit" disabled={loading}>
            {loading
              ? form.id
                ? "Updating..."
                : "Creating..."
              : form.id
              ? "Update Enrollment"
              : "Create Enrollment"}
          </button>
          {form.id && (
            <button type="button" className="cancel" onClick={clearForm}>
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      <hr />

      <h3>Enrollments List</h3>
      {loadingEnrollments ? (
        <p>Loading enrollments...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : enrollments.length === 0 ? (
        <p>No enrollments found.</p>
      ) : (
        <table className="styled-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Service</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Progress</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {enrollments.map((enroll) => (
              <tr key={enroll.id}>
                <td>{enroll.id}</td>
                <td>{enroll.patient?.name || "Unknown Patient"}</td>
                <td>{enroll.service?.name || "Unknown Service"}</td>
                <td>{enroll.startDate}</td>
                <td>{enroll.endDate}</td>
                <td>{enroll.progress} %</td>
                <td>
                  <button onClick={() => handleEdit(enroll)} disabled={loading}>
                    Edit
                  </button>
                  <button
                    className="delete"
                    onClick={() => handleDelete(enroll.id)}
                    disabled={loading}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Styling */}
      <style>{`
        .container {
          max-width: 900px;
          margin: auto;
          padding: 20px;
          font-family: Arial, sans-serif;
        }

        .form-box {
          display: grid;
          gap: 15px;
          margin-bottom: 20px;
          padding: 15px;
          border: 1px solid #ccc;
          border-radius: 8px;
          background: #fafafa;
        }

        label {
          display: flex;
          flex-direction: column;
          font-weight: bold;
        }

        select, input[type="date"], input[type="number"] {
          padding: 8px;
          border: 1px solid #aaa;
          border-radius: 4px;
          margin-top: 5px;
        }

        .button-group {
          display: flex;
          gap: 10px;
        }

        button {
          padding: 8px 14px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 14px;
        }

        button:hover {
          opacity: 0.9;
        }

        button[type="submit"] {
          background-color: #4CAF50;
          color: white;
        }

        .cancel {
          background-color: #aaa;
          color: white;
        }

        .delete {
          background-color: #f44336;
          color: white;
          margin-left: 5px;
        }

        .styled-table {
          border-collapse: collapse;
          margin-top: 20px;
          width: 100%;
          border: 1px solid #ccc;
        }

        .styled-table thead tr {
          background-color: #4CAF50;
          color: white;
        }

        .styled-table th, .styled-table td {
          padding: 12px 15px;
          border: 1px solid #ccc;
          text-align: center;
        }

        .styled-table tbody tr:nth-child(even) {
          background-color: #f9f9f9;
        }

        .styled-table tbody tr:hover {
          background-color: #f1f1f1;
        }
      `}</style>
    </div>
  );
};

export default EnrollmentsCRUD;
