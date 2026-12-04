import "./adminPanel.css";
import { useEffect, useState } from "react";

function AdminPanel({ onHome }) {
  const [complaints, setComplaints] = useState([]);

  // Get all complaints from backend
  async function fetchComplaints() {
    try {
      const response = await fetch("http://localhost:5000/api/complaints");

      const data = await response.json();

      if (!response.ok) {
        throw new Error("Failed to fetch complaints");
      }

      setComplaints(data.complaints);
    } catch (error) {
      alert(error.message);
    }
  }

  // Load complaints when page opens
  useEffect(() => {
    async function loadComplaints() {
      await fetchComplaints();
    }

    loadComplaints();
  }, []);

  // Update complaint status
  async function updateStatus(id, status) {
    try {
      const response = await fetch(
        `http://localhost:5000/api/complaints/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed");
      }

      setComplaints((previous) =>
        previous.map((item) =>
          item.complaintId === id ? data.complaint : item,
        ),
      );
    } catch (error) {
      alert(error.message);
    }
  }

  // Delete complaint
  async function deleteComplaint(id) {
    try {
      const response = await fetch(
        `http://localhost:5000/api/complaints/${id}`,
        {
          method: "DELETE",
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setComplaints((previous) =>
        previous.filter((item) => item.complaintId !== id),
      );
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <section className="admin-section">
      <h2>
        Admin Panel<button onClick={onHome}>←Back to Home</button>
      </h2>
      <p>Manage Student Grievances</p>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Complaint ID</th>
              <th>Student Name</th>
              <th>Room</th>
              <th>Category</th>
              <th>Description</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {complaints.map((item) => (
              <tr key={item._id}>
                <td>{item.complaintId}</td>
                <td>{item.name}</td>
                <td>{item.room}</td>
                <td>{item.category}</td>
                <td>{item.description}</td>
                <td>{item.status}</td>

                <td>
                  <button
                    onClick={() =>
                      updateStatus(
                        item.complaintId,
                        item.status === "Pending" ? "Resolved" : "Pending",
                      )
                    }
                  >
                    {item.status === "Pending"
                      ? "Mark Resolved"
                      : "Mark Pending"}
                  </button>

                  <button onClick={() => deleteComplaint(item.complaintId)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {complaints.length === 0 && (
              <tr>
                <td colSpan="7">No complaints found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default AdminPanel;
