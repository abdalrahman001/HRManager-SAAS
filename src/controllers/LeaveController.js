// src/controllers/LeaveController.js
const Leave = require("../Models/Leave.js");

// =============================
// Employee actions
// =============================
exports.getLeavesByEmployee = async (req, res) => {
  try {
    const leaves = await Leave.getByEmployee(req.user.employee_id);
    res.json(leaves);
  } catch (err) {
    console.error("getLeavesByEmployee error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.getLeaveById = async (req, res) => {
  try {
    const { leave_id } = req.params;
    const leave = await Leave.getById(leave_id);

    if (!leave || leave.employee_id !== req.user.employee_id) {
      return res.status(404).json({ message: "Leave not found" });
    }

    res.json(leave);
  } catch (err) {
    console.error("getLeaveById error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.createLeave = async (req, res) => {
  try {
    const { leave_type, start_date, end_date, reason } = req.body;
    await Leave.create({
      employee_id: req.user.employee_id,
      leave_type,
      start_date,
      end_date,
      reason,
    });

    res.status(201).json({ message: "Leave request created" });
  } catch (err) {
    console.error("createLeave error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.updateLeaveEmployee = async (req, res) => {
  try {
    const { leave_id } = req.params;
    const { leave_type, start_date, end_date, reason } = req.body;

    // Ensure employee owns this leave
    const leave = await Leave.getById(leave_id);
    if (!leave || leave.employee_id !== req.user.employee_id) {
      return res.status(404).json({ message: "Leave not found" });
    }

    await Leave.update(leave_id, { leave_type, start_date, end_date, reason });
    res.json({ message: "Leave updated" });
  } catch (err) {
    console.error("updateLeaveEmployee error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.deleteLeave = async (req, res) => {
  try {
    const { leave_id } = req.params;

    const leave = await Leave.getById(leave_id);
    if (!leave || leave.employee_id !== req.user.employee_id) {
      return res.status(404).json({ message: "Leave not found" });
    }

    await Leave.delete(leave_id);
    res.json({ message: "Leave deleted" });
  } catch (err) {
    console.error("deleteLeave error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// =============================
// Admin actions
// =============================
exports.getAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.getAll();
    res.json(leaves);
  } catch (err) {
    console.error("getAllLeaves error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.updateLeaveAdmin = async (req, res) => {
  try {
    const { leave_id } = req.params;
    const { status } = req.body;

    const leave = await Leave.getById(leave_id);
    if (!leave) {
      return res.status(404).json({ message: "Leave not found" });
    }

    await Leave.update(leave_id, { status });
    res.json({ message: "Leave status updated by admin" });
  } catch (err) {
    console.error("updateLeaveAdmin error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
