import React from "react";

const Welcome = () => (
  <div
    className="d-flex justify-content-center align-items-center mt-5"
    style={{
      minHeight: "100vh",
      backgroundImage:
        "url('https://www.shutterstock.com/image-photo/closeup-healthcare-professional-scrubs-arms-260nw-2483848893.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
  >
    {/* Overlay card */}
    <div
      className="border rounded shadow p-5 text-center"
      style={{
        maxWidth: "600px",
        width: "100%",
        borderColor: "#0d6efd",
        borderWidth: "2px",
        backgroundColor: "rgba(248, 249, 250, 0.9)", // Transparent effect
      }}
    >
      {/* Image Section */}
      <img
        src="https://img.freepik.com/free-vector/healthy-lifestyle-diet-fitness-vector-sign-shape-heart-with-multiple-icons_1284-44073.jpg"
        alt="Welcome"
        className="img-fluid mb-4"
        style={{
          maxHeight: "200px",
          objectFit: "contain",
          borderRadius: "10px",
        }}
      />

      {/* Heading and Text */}
      <h1 style={{ color: "#0d6efd", fontWeight: "bold" }}>
        HealthCare Portal
      </h1>
      <p style={{ fontSize: "1.1rem", color: "#495057" }}>
        Your dashboard for managing patients, appointments, and wellness
        services.
      </p>
    </div>
  </div>
);

export default Welcome;
