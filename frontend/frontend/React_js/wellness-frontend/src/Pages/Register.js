import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/Api"; // your API register function

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "PATIENT",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await registerUser(form);
      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration failed. Please check your inputs."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center my-5">
      <div className="col-md-6">
        <div
          className="card shadow-sm p-4 border border-primary rounded-3"
          style={{ borderWidth: "2px" }}
        >
          <h3 className="mb-4 text-center">Register</h3>

          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label fw-bold">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className="form-control border border-secondary rounded-2"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Your full name"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label fw-bold">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-control border border-secondary rounded-2"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label fw-bold">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                className="form-control border border-secondary rounded-2"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
                placeholder="Choose a strong password"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="role" className="form-label fw-bold">
                Role
              </label>
              <select
                id="role"
                name="role"
                className="form-select border border-secondary rounded-2"
                value={form.role}
                onChange={handleChange}
                required
              >
                <option value="PATIENT">Patient</option>
                <option value="DOCTOR">Doctor</option>
                <option value="WELLNESS_PROVIDER">Wellness Provider</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 border rounded-2"
              disabled={loading}
            >
              {loading ? "Registering..." : "Register"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
