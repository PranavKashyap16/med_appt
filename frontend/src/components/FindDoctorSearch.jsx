
import React, { useState } from "react";

const FindDoctorSearch = ({ doctors = [], onSearch }) => {
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);

    if (onSearch) {
      onSearch(value);
    }
  };

  const filteredDoctors = doctors.filter((doctor) => {
    const name = doctor.firstName || doctor.name || "";
    const specialization = doctor.doctorDepartment || doctor.specialization || "";

    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      specialization.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="doctor-search">
      <h2>Find Your Doctor</h2>

      <input
        type="text"
        placeholder="Search by doctor name or specialization"
        value={search}
        onChange={handleSearch}
      />

      <div className="doctor-results">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doctor, index) => (
            <div key={doctor._id || index} className="doctor-card">
              <h3>
                {doctor.firstName || doctor.name}
              </h3>
              <p>
                {doctor.doctorDepartment || doctor.specialization}
              </p>
              <p>{doctor.email}</p>
            </div>
          ))
        ) : (
          <p>No doctors found.</p>
        )}
      </div>
    </div>
  );
};

export default FindDoctorSearch;
