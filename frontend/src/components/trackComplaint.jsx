import { useState } from "react";

function TrackComplaint() {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  //check complaint status
  async function handleTrack(e) {
    e.preventDefault();
    // clear previous status
    setStatus("");
    const response = await fetch(`http://localhost:5000/api/complaints/${id}`);

    const data = await response.json();

    if (response.ok) {
      setStatus(data.complaint.status);
    } else {
      setStatus("Complaint not found");
    }
    //clear entered details after clicking

    setId("");
    setName("");
  }
  return (
    <section className="track-section" id="track">
      <h2>Track Your Complaint</h2>

      <form onSubmit={handleTrack}>
        <input
          type="text"
          placeholder="Enter Complaint ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Enter Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <button type="submit">CheckStatus</button>
      </form>

      {status && <p>Status: {status}</p>}
    </section>
  );
}

export default TrackComplaint;
