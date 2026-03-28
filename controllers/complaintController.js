import Complaint from "../models/complaint.js";

// CREATE complaint (Student)
export const createComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.create({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json({
      message: "Complaint created",
      complaint,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET all complaints (Admin)
export const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().populate(
      "createdBy",
      "name email",
    );

    res.status(200).json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET student complaints
export const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ createdBy: req.user._id });

    res.status(200).json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE status (Admin)
export const updateComplaintStatus = async (req, res) => {
  try {
    const { status, adminRemark } = req.body;

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status, adminRemark },
      { new: true },
    );

    res.status(200).json({
      message: "Complaint updated",
      complaint,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE complaint (optional)
export const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndDelete(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.status(200).json({ message: "Complaint deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// RATE complaint (Student)
export const rateComplaint = async (req, res) => {
  try {
    const { rating, feedback } = req.body;

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { rating, feedback },
      { new: true },
    );

    res.status(200).json({
      message: "Rating submitted",
      complaint,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
