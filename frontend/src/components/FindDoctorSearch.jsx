
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const FindDoctorSearch = ({ doctors = [], onSearch }) => {
  const [search, setSearch] = useState("");
  const [speciality, setSpeciality] = useState("");

  const navigate = useNavigate();

  const specialities = [
    "Cardiology",
    "Dermatology",
    "Neurology",
    "Pediatrics",
    "Orthopedics",
    "Gynecology",
    "General Medicine"
  ];

  const handleSearch = (e) => {
    e.preventDefault();

    if (onSearch) {
      onSearch(search, speciality);
    }

    navigate(
      `/doctors?search=${encodeURIComponent(search)}&speciality=${encodeURIComponent(speciality)}`
    );
  };

  return (
    <div className="doctor-search">
      <h2>Find Your Doctor</h2>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search doctor by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={speciality}
          onChange={(e) => setSpeciality(e.target.value)}
        >
          <option value="">Select Speciality</option>
          {specialities.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <button type="submit">Search Doctor</button>
      </form>

      <div className="doctor-results">
        {doctors
          .filter((doctor) => {
            const name = doctor.firstName || doctor.name || "";
            const department =
              doctor.doctorDepartment || doctor.specialization || "";

            return (
              name.toLowerCase().includes(search.toLowerCase()) &&
              (!speciality || department.toLowerCase() === speciality.toLowerCase())
            );
          })
          .map((doctor, index) => (
            <div key={doctor._id || index} className="doctor-card">
              <h3>{doctor.firstName || doctor.name}</h3>
              <p>{doctor.doctorDepartment || doctor.specialization}</p>
              <p>{doctor.email}</p>
            </div>
          ))}
      </div>
    </div>
  );
};

export default FindDoctorSearch;
