//complaintRoutes.js- Uses the model to save and retrieve complaints.

const express = require("express");
const router = express.Router();

const {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaintStatus,
  deleteComplaint,
} = require("../controllers/complaintController");

// Submit a new complaint
router.post("/", createComplaint);

// Get all complaints
router.get("/", getComplaints);

// Get complaint by ID
router.get("/:complaintId", getComplaintById);
// Put request to update complaint status
router.put("/:complaintId", updateComplaintStatus);

// Delete a complaint by ID
router.delete("/:complaintId", deleteComplaint);
module.exports = router;
