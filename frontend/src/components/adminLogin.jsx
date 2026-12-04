import { useState } from "react";
import "./adminLogin.css";
function AdminLogin({ onLogin, onHome }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(event) {
    event.preventDefault();

    if (username === "admin" && password === "admin@123") {
      onLogin();
    } else {
      alert("Invalid username or password");
    }
  }

  return (
    <div className="login-section">
      <h2>Admin Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>

      <p className="back-link" onClick={onHome}>
        ← Back to Home
      </p>
    </div>
  );
}

export default AdminLogin;
