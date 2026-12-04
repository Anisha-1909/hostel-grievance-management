import { useState } from "react";

function GrievanceForm() {
  // Store form values
  const [name, setName] = useState("");
  const [room, setRoom] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  // submit grievance form
  async function handleSubmit(event) {
    event.preventDefault();

    const id = "HG" + Math.floor(100 + Math.random() * 900);

    // Collect all form values
    const complaintData = {
      complaintId: id,
      name: name,
      room: room,
      category: category,
      description: description,
      status: "Pending",
    };

    try {
      // Send complaint details to backend
      const response = await fetch("http://localhost:5000/api/complaints", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(complaintData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Submission failed");
      }
      // Show success message and complaint ID
      alert(
        "Grievance submitted successfully!\nComplaint ID: " +
          data.complaint.complaintId,
      );
      // // Send complaint details to App.jsx
      // onComplaintSubmit({
      //   id: data.complaint.complaintId,
      // });

      // Clear form after submission
      setName("");
      setRoom("");
      setCategory("");
      setDescription("");
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <section className="form-section" id="submit">
      <h2>Submit Your Grievance</h2>

      <p className="description">
        Please provide details about your hostel issue.
      </p>

      <form onSubmit={handleSubmit}>
        <label>Student Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Room Number</label>
        <input
          type="text"
          placeholder="Enter room number"
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          required
        />

        <label>Grievance Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option value="">Select category</option>
          <option>Room Maintenance</option>
          <option>Water Problem</option>
          <option>Electricity</option>
          <option>Food</option>
          <option>Cleanliness</option>
          <option>Other</option>
        </select>

        <label>Complaint Description</label>
        <textarea
          placeholder="Describe your issue..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        ></textarea>

        <button type="submit">Submit Grievance</button>
      </form>
    </section>
  );
}

export default GrievanceForm;
