import React, { useState, useEffect } from "react";
import {
  registerPatient,
  loginPatient,
  getPatientById,
  updatePatientProfile,
  getHealthRecords,
  updateHealthRecords
} from "../services/Api";

const Patients = () => {
  const [patientId, setPatientId] = useState(null);
  const [token, setToken] = useState("");
  const [patient, setPatient] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    dob: ""
  });
  const [healthRecords, setHealthRecords] = useState("");

  // ======================
  // Fetch patient profile
  // ======================
  const fetchPatient = async () => {
    if (!patientId || !token) return;
    try {
      const response = await getPatientById(patientId, token);
      setPatient(response.data);
      const recordsRes = await getHealthRecords(patientId, token);
      setHealthRecords(recordsRes.data.records);
    } catch (error) {
      console.error("Error fetching patient:", error);
    }
  };

  useEffect(() => {
    fetchPatient();
  }, [patientId, token]);

  // ======================
  // Register Patient
  // ======================
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await registerPatient(patient);
      alert("Patient registered successfully! ID: " + response.data.id);
      setPatientId(response.data.id);
    } catch (error) {
      console.error("Registration error:", error);
    }
  };

  // ======================
  // Login Patient
  // ======================
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await loginPatient({
        email: patient.email,
        password: patient.password
      });
      setToken(response.data.token);
      alert("Login successful!");
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  // ======================
  // Update Profile
  // ======================
  const handleUpdateProfile = async () => {
    try {
      const response = await updatePatientProfile(patientId, patient, token);
      setPatient(response.data);
      alert("Profile updated!");
    } catch (error) {
      console.error("Update error:", error);
    }
  };

  // ======================
  // Update Health Records
  // ======================
  const handleUpdateHealthRecords = async () => {
    try {
      const response = await updateHealthRecords(patientId, healthRecords, token);
      setHealthRecords(response.data.healthRecords);
      alert("Health records updated!");
    } catch (error) {
      console.error("Health record update error:", error);
    }
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 text-primary fw-bold">
        Patient Management
      </h2>

      {/* Register Form */}
      <form
        onSubmit={handleRegister}
        className="card shadow p-4 mb-4 border-0"
        style={{ borderRadius: "15px" }}
      >
        <h3 className="text-secondary mb-3">Register</h3>
        <input
          className="form-control mb-2"
          placeholder="Name"
          value={patient.name}
          onChange={(e) => setPatient({ ...patient, name: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Email"
          value={patient.email}
          onChange={(e) => setPatient({ ...patient, email: e.target.value })}
        />
        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={(e) => setPatient({ ...patient, password: e.target.value })}
        />
        <button type="submit" className="btn btn-success w-100">
          Register
        </button>
      </form>

      {/* Login Form */}
      <form
        onSubmit={handleLogin}
        className="card shadow p-4 mb-4 border-0"
        style={{ borderRadius: "15px" }}
      >
        <h3 className="text-secondary mb-3">Login</h3>
        <input
          className="form-control mb-2"
          placeholder="Email"
          value={patient.email}
          onChange={(e) => setPatient({ ...patient, email: e.target.value })}
        />
        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={(e) => setPatient({ ...patient, password: e.target.value })}
        />
        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>
      </form>

      {/* Profile Section */}
      <div
        className="card shadow p-4 mb-4 border-0"
        style={{ borderRadius: "15px" }}
      >
        <h3 className="text-secondary mb-3">Profile</h3>
        <input
          className="form-control mb-2"
          placeholder="Name"
          value={patient.name}
          onChange={(e) => setPatient({ ...patient, name: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Phone"
          value={patient.phone}
          onChange={(e) => setPatient({ ...patient, phone: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Address"
          value={patient.address}
          onChange={(e) => setPatient({ ...patient, address: e.target.value })}
        />
        <input
          type="date"
          className="form-control mb-3"
          placeholder="DOB"
          value={patient.dob || ""}
          onChange={(e) => setPatient({ ...patient, dob: e.target.value })}
        />
        <button onClick={handleUpdateProfile} className="btn btn-warning w-100">
          Update Profile
        </button>
      </div>

      {/* Health Records Section */}
      <div
        className="card shadow p-4 border-0"
        style={{ borderRadius: "15px" }}
      >
        <h3 className="text-secondary mb-3">Health Records</h3>
        <textarea
          className="form-control mb-3"
          value={healthRecords}
          rows="5"
          onChange={(e) => setHealthRecords(e.target.value)}
        />
        <button
          onClick={handleUpdateHealthRecords}
          className="btn btn-info text-white w-100"
        >
          Update Health Records
        </button>
      </div>
    </div>
  );
};

export default Patients;
