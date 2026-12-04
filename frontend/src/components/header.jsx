import { useNavigate } from "react-router-dom";
function Header() {
  const navigate = useNavigate();
  return (
    <header className="header">
      <h1>🏢 Hostel Grievance Management</h1>

      <p>Your concerns matter. Report issues and track their resolution.</p>

      <nav>
        <a href="#submit">Submit Grievance</a>
        <a href="#track">Track Status</a>
        <button onClick={() => navigate("/")}>← Back to Home</button>
      </nav>
    </header>
  );
}

export default Header;
