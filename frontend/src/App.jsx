import { useState } from "react";
import Header from "./components/header";
import Grievance from "./components/grievanceform";
import TrackComplaint from "./components/trackComplaint";
import AdminPanel from "/adminPanel";
import AdminLogin from "./components/adminLogin";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import HomePage from "./homePage";
import "./App.css";

function StudentPage() {
  const [complaints, setComplaints] = useState([]);
  return (
    <div className="container">
      <Header />
      <Grievance onComplaintSubmit={setComplaints} />

      <TrackComplaint complaints={complaints} />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/student" element={<StudentPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  );
}

function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  return isLoggedIn ? (
    <AdminPanel onHome={() => navigate("/")} />
  ) : (
    <AdminLogin
      onLogin={() => setIsLoggedIn(true)}
      onHome={() => navigate("/")}
    />
  );
}

export default App;

// Form submission → Generate complaint ID → Store data in App.jsx → Pass data to TrackComplaint → Display result.
