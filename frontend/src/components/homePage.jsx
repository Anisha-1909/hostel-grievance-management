import { Link } from "react-router-dom";
import "./homePage.css";

function HomePage() {
  return (
    <div className="home-page">
      <h1>Hostel Grievance Management</h1>
      <p className="description">Welcome! Select your portal to continue.</p>
      <img
        src="/images/Hostel.png"
        alt="Hostel Building"
        className="home-image"
      />
      <div className="portal-container">
        <Link to="/student" className="portal">
          <h2>Student Portal</h2>
          <p>Submit your complaints and track their status.</p>
          <span>Continue →</span>
        </Link>

        <Link to="/admin" className="portal">
          <h2>Admin Portal</h2>
          <p>Manage student complaints and update their status.</p>
          <span>Continue →</span>
        </Link>
      </div>
    </div>
  );
}

export default HomePage;
