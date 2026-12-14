
import React, { useState } from "react";

const ProfileCard = () => {
  const [profile, setProfile] = useState({
    name: "Pranav Kashyap",
    email: "patient@example.com",
    phone: "9876543210",
    address: "Bengaluru, India"
  });

  const [editing, setEditing] = useState(false);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEditing(false);
    alert("Profile updated successfully!");
  };

  return (
    <div className="profile-card">
      <h2>Patient Profile</h2>

      {!editing ? (
        <>
          <h3>{profile.name}</h3>
          <p>Email: {profile.email}</p>
          <p>Phone: {profile.phone}</p>
          <p>Address: {profile.address}</p>

          <button onClick={() => setEditing(true)}>
            Edit Profile
          </button>
        </>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            value={profile.name}
            onChange={handleChange}
            placeholder="Name"
            required
          />

          <input
            name="email"
            type="email"
            value={profile.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />

          <input
            name="phone"
            value={profile.phone}
            onChange={handleChange}
            placeholder="Phone"
            required
          />

          <input
            name="address"
            value={profile.address}
            onChange={handleChange}
            placeholder="Address"
          />

          <button type="submit">Save Changes</button>

          <button
            type="button"
            onClick={() => setEditing(false)}
          >
            Cancel
          </button>
        </form>
      )}
    </div>
  );
};

export default ProfileCard;
