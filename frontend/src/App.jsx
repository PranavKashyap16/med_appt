
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Sign_Up from "./components/Sign_Up";
import FindDoctorSearch from "./components/FindDoctorSearch";

const Notification = () => {
  return (
    <div className="notification-container">
      <p>Welcome to MedCare! Book your doctor appointment today.</p>
    </div>
  );
};

const Home = () => (
  <div>
    <h1>Welcome to MedCare</h1>
    <p>Your health, our priority. Book doctor appointments online.</p>
  </div>
);

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      {/* Application-wide Notification */}
      <Notification />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Sign_Up />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/appointments"
          element={<FindDoctorSearch />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
