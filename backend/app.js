//Create and configure the server
const express = require("express");
const cors = require("cors");

const complaintRoutes = require("./routes/complaintRoutes");

const app = express(); //middleware

app.use(cors());
app.use(express.json());

// Complaint API routes
app.use("/api/complaints", complaintRoutes);
module.exports = app;
