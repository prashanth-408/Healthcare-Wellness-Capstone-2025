import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/Api";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await loginUser(form);
      const token = res.data.token;
      if (!token) throw new Error("No token received");

      localStorage.setItem("hc_token", token);
      login({ token, user: null });
      navigate("/");
    } catch {
      setError("Login failed—please check your email and password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100 position-relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1586773860418-d37222d8fce3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="position-absolute w-100 h-100 bg-dark opacity-50"></div>

      <div
        className="card rounded-4 shadow-lg p-4 position-relative"
        style={{ width: "400px", zIndex: 1, backgroundColor: "rgba(255,255,255,0.9)" }}
      >
        {/* Custom Icon from Flaticon */}
        <div className="text-center mb-4">
          <img
            src="https://cdn-icons-gif.flaticon.com/17905/17905396.gif"
            alt="Login Icon"
            width="80"
            height="80"
            className="mb-3"
          />
          <h3 className="fw-bold text-dark">Welcome Back</h3>
          <p className="text-muted">Login to your account</p>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-control rounded-3"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-control rounded-3"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 rounded-3 fw-semibold"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" />
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

        <div className="text-center mt-3">
          <small className="text-muted">
            Don’t have an account? <a href="/register">Register</a>
          </small>
        </div>
      </div>
    </div>
  );
};

export default Login;
