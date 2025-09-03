import React, { useEffect, useState } from "react";
import {
  getPayments,
  createPayment,
  updatePayment,
  deletePayment,
  getAllPatients,
  getAppointments,
  getWellnessServices,
} from "../services/Api";

const PaymentsCRUD = () => {
  const [payments, setPayments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [services, setServices] = useState([]);

  const [form, setForm] = useState({
    id: null,
    patientId: "",
    appointmentId: "",
    serviceId: "",
    paymentStatus: "PENDING",
    paymentDate: "",
    transactionId: "",
    amount: "",
  });

  const [loading, setLoading] = useState(false);
  const [loadingPayments, setLoadingPayments] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    fetchDropdownData();
    fetchPayments();
  }, []);

  const fetchDropdownData = async () => {
    try {
      const [patientsRes, appointmentsRes, servicesRes] = await Promise.all([
        getAllPatients(),
        getAppointments(),
        getWellnessServices(),
      ]);
      setPatients(patientsRes.data);
      setAppointments(appointmentsRes.data);
      setServices(servicesRes.data);
    } catch (e) {
      console.error("Failed to load dropdown data", e);
    }
  };

  const fetchPayments = async () => {
    setLoadingPayments(true);
    setError(null);
    try {
      const res = await getPayments();
      setPayments(res.data);
    } catch (err) {
      setError("Failed to load payments.");
      console.error(err);
    } finally {
      setLoadingPayments(false);
    }
  };

  const clearForm = () => {
    setForm({
      id: null,
      patientId: "",
      appointmentId: "",
      serviceId: "",
      paymentStatus: "PENDING",
      paymentDate: "",
      transactionId: "",
      amount: "",
    });
    setError(null);
    setSuccess(null);
  };

  const generateTransactionId = () => {
    return "TXN-" + Date.now() + "-" + Math.floor(Math.random() * 1000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "amount" ? parseFloat(value) || "" : value,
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
        appointmentId: Number(form.appointmentId),
        serviceId: Number(form.serviceId),
        paymentStatus: form.paymentStatus,
        paymentDate: form.paymentDate ? new Date(form.paymentDate) : new Date(),
        transactionId: form.id ? form.transactionId : generateTransactionId(),
        amount: Number(form.amount),
      };

      if (isNaN(payload.amount) || payload.amount <= 0) {
        setError("Amount is required and must be a positive number.");
        setLoading(false);
        return;
      }

      if (form.id) {
        await updatePayment(form.id, payload);
        setSuccess("Payment updated successfully!");
      } else {
        await createPayment(payload);
        setSuccess("Payment created successfully!");
      }

      clearForm();
      fetchPayments();
    } catch (err) {
      setError("Failed to save payment.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (payment) => {
    setForm({
      id: payment.id,
      patientId: payment.patient?.id || payment.patientId || "",
      appointmentId: payment.appointment?.id || payment.appointmentId || "",
      serviceId: payment.service?.id || payment.serviceId || "",
      paymentStatus: payment.paymentStatus || "PENDING",
      paymentDate: payment.paymentDate ? payment.paymentDate.substring(0, 16) : "",
      transactionId: payment.transactionId || "",
      amount: payment.amount || "",
    });
    setError(null);
    setSuccess(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete this payment?")) return;

    setLoading(true);
    try {
      await deletePayment(id);
      setSuccess("Payment deleted.");
      if (form.id === id) clearForm();
      fetchPayments();
    } catch (err) {
      setError("Failed to delete payment.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "15px" }}>{form.id ? "Edit Payment" : "New Payment"}</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        style={{
          marginBottom: "20px",
          padding: "20px",
          border: "2px solid #0d6efd",
          borderRadius: "10px",
          background: "#f8f9fa",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <label style={{ display: "block", marginBottom: "10px" }}>
          Patient:
          <select
            name="patientId"
            value={form.patientId}
            onChange={handleChange}
            required
            style={{
              marginLeft: "10px",
              padding: "5px",
              border: "1px solid #ccc",
              borderRadius: "5px",
            }}
          >
            <option value="">Select a patient</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.email})
              </option>
            ))}
          </select>
        </label>

        <label style={{ display: "block", marginBottom: "10px" }}>
          Appointment:
          <select
            name="appointmentId"
            value={form.appointmentId}
            onChange={handleChange}
            required
            style={{
              marginLeft: "10px",
              padding: "5px",
              border: "1px solid #ccc",
              borderRadius: "5px",
            }}
          >
            <option value="">Select an appointment</option>
            {appointments.map((a) => (
              <option key={a.id} value={a.id}>
                {a.appointmentDate} - {a.status}
              </option>
            ))}
          </select>
        </label>

        <label style={{ display: "block", marginBottom: "10px" }}>
          Service:
          <select
            name="serviceId"
            value={form.serviceId}
            onChange={handleChange}
            required
            style={{
              marginLeft: "10px",
              padding: "5px",
              border: "1px solid #ccc",
              borderRadius: "5px",
            }}
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>

        <label style={{ display: "block", marginBottom: "10px" }}>
          Payment Status:
          <select
            name="paymentStatus"
            value={form.paymentStatus}
            onChange={handleChange}
            required
            style={{
              marginLeft: "10px",
              padding: "5px",
              border: "1px solid #ccc",
              borderRadius: "5px",
            }}
          >
            <option value="PENDING">PENDING</option>
            <option value="SUCCESS">SUCCESS</option>
            <option value="FAILED">FAILED</option>
          </select>
        </label>

        <label style={{ display: "block", marginBottom: "10px" }}>
          Payment Date:
          <input
            type="datetime-local"
            name="paymentDate"
            value={form.paymentDate}
            onChange={handleChange}
            style={{
              marginLeft: "10px",
              padding: "5px",
              border: "1px solid #ccc",
              borderRadius: "5px",
            }}
          />
        </label>

        <label style={{ display: "block", marginBottom: "10px" }}>
          Transaction ID:{" "}
          <strong>{form.id ? form.transactionId : "Auto-generated on create"}</strong>
        </label>

        <label style={{ display: "block", marginBottom: "10px" }}>
          Amount:
          <input
            type="number"
            step="0.01"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            required
            min="0.01"
            style={{
              marginLeft: "10px",
              padding: "5px",
              border: "1px solid #ccc",
              borderRadius: "5px",
            }}
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          style={{
            marginRight: "10px",
            padding: "8px 15px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#0d6efd",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          {loading
            ? form.id
              ? "Updating..."
              : "Creating..."
            : form.id
            ? "Update Payment"
            : "Create Payment"}
        </button>
        {form.id && (
          <button
            type="button"
            onClick={clearForm}
            style={{
              padding: "8px 15px",
              borderRadius: "6px",
              border: "1px solid #6c757d",
              backgroundColor: "#fff",
              color: "#6c757d",
              cursor: "pointer",
            }}
          >
            Cancel Edit
          </button>
        )}
      </form>

      <h3>Payments List</h3>
      {loadingPayments ? (
        <p>Loading payments...</p>
      ) : payments.length === 0 ? (
        <p>No payments found.</p>
      ) : (
        <table
          style={{
            borderCollapse: "collapse",
            width: "100%",
            border: "2px solid #0d6efd",
            borderRadius: "10px",
            overflow: "hidden",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <thead style={{ backgroundColor: "#e9f5ff" }}>
            <tr>
              {[
                "ID",
                "Patient Name",
                "Patient Email",
                "Appointment Date",
                "Appointment Status",
                "Service Name",
                "Status",
                "Payment Date",
                "Transaction ID",
                "Amount",
                "Actions",
              ].map((header) => (
                <th
                  key={header}
                  style={{
                    border: "1px solid #ddd",
                    padding: "12px",
                    textAlign: "left",
                  }}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {payments.map((payment, index) => (
              <tr
                key={payment.id}
                style={{
                  backgroundColor: index % 2 === 0 ? "#fff" : "#f9f9f9",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#e9f5ff")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    index % 2 === 0 ? "#fff" : "#f9f9f9")
                }
              >
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{payment.id}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {payment.patient?.name || payment.patientId || "N/A"}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {payment.patient?.email || "N/A"}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {payment.appointment?.appointmentDate ||
                    payment.appointmentId ||
                    "N/A"}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {payment.appointment?.status || "N/A"}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {payment.service?.name || payment.serviceId || "N/A"}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {payment.paymentStatus}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {payment.paymentDate
                    ? new Date(payment.paymentDate).toLocaleString()
                    : "N/A"}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {payment.transactionId}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {payment.amount?.toFixed(2) || "0.00"}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  <button
                    onClick={() => handleEdit(payment)}
                    disabled={loading}
                    style={{
                      marginRight: "5px",
                      padding: "5px 10px",
                      borderRadius: "5px",
                      border: "none",
                      backgroundColor: "#ffc107",
                      color: "#000",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(payment.id)}
                    disabled={loading}
                    style={{
                      padding: "5px 10px",
                      borderRadius: "5px",
                      border: "none",
                      backgroundColor: "#dc3545",
                      color: "#fff",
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
      )}
    </div>
  );
};

export default PaymentsCRUD;
