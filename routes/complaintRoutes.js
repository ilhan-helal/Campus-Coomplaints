import express from "express";
import {
  createComplaint,
  getAllComplaints,
  getMyComplaints,
  updateComplaintStatus,
  deleteComplaint,
  rateComplaint,
} from "../controllers/complaintController.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Student routes
router.post("/", protect, createComplaint);
router.get("/my", protect, getMyComplaints);
router.put("/:id/rate", protect, rateComplaint);

// Admin routes
router.get("/", protect, adminOnly, getAllComplaints);
router.put("/:id", protect, adminOnly, updateComplaintStatus);
router.delete("/:id", protect, adminOnly, deleteComplaint);

export default router;
