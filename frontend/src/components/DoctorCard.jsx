
import React, { useState } from "react";

const DoctorCard = ({ doctor, appointmentId, setAppointments }) => {
  const [cancelled, setCancelled] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCancelAppointment = async () => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    try {
      setLoading(true);

      const response = await fetch(
        `http://localhost:5000/api/v1/appointment/cancel/${appointmentId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Cancellation failed");
      }

      // Remove cancelled appointment from parent state
      if (setAppointments) {
        setAppointments((prev) =>
          prev.filter(
            (appointment) =>
              appointment._id !== appointmentId
          )
        );
      }

      // Update localStorage
      const appointments = JSON.parse(
        localStorage.getItem("appointments") || "[]"
      );

      const updatedAppointments = appointments.filter(
        (appointment) =>
          appointment._id !== appointmentId
      );

      localStorage.setItem(
        "appointments",
        JSON.stringify(updatedAppointments)
      );

      setCancelled(true);
      alert("Appointment cancelled successfully!");

    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="doctor-card">
      <h3>{doctor?.firstName} {doctor?.lastName}</h3>
      <p>Department: {doctor?.doctorDepartment}</p>
      <p>Email: {doctor?.email}</p>

      {cancelled ? (
        <p>Appointment Cancelled</p>
      ) : (
        <button
          onClick={handleCancelAppointment}
          disabled={loading}
        >
          {loading ? "Cancelling..." : "Cancel Appointment"}
        </button>
      )}
    </div>
  );
};

export default DoctorCard;
