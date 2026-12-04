//Complaint.js → Defines the schema and creates the model.
const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({
  complaintId: {
    type: String,
    required: true,
  },

  name: {
    type: String,
    required: true,
  },

  room: {
    type: String,
    required: true,
  },

  category: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  status: {
    type: String,
    default: "Pending",
  },
});

module.exports = mongoose.model("Complaint", complaintSchema);
