// src/Routes/leaveRoutes.js
const express = require("express");
const router = express.Router();
const LeaveController = require("../controllers/LeaveController.js");
const AuthController = require("../controllers/authcontroller.js");
console.log("LeaveController.getLeavesByEmployee:", LeaveController.getLeavesByEmployee);
console.log("LeaveController.getLeaveById:", LeaveController.getLeaveById);
console.log("LeaveController.createLeave:", LeaveController.createLeave);
console.log("LeaveController.updateLeaveEmployee:", LeaveController.updateLeaveEmployee);
console.log("LeaveController.deleteLeave:", LeaveController.deleteLeave);
console.log("LeaveController.getAllLeaves:", LeaveController.getAllLeaves);
console.log("LeaveController.updateLeaveAdmin:", LeaveController.updateLeaveAdmin);

console.log("AuthController.authMiddleware:", AuthController.authMiddleware);
console.log("AuthController.authorizeRoles:", AuthController.authorizeRoles);


// ==============================
// Employee routes (self-service)
// ==============================

// Get all leaves for logged-in employee
router.get(
  "/self",
  AuthController.authMiddleware,
  LeaveController.getLeavesByEmployee
);

// Get a specific leave by ID (employee can only view own)
router.get(
  "/self/:leave_id",
  AuthController.authMiddleware,
  LeaveController.getLeaveById
);

// Create a leave request
router.post(
  "/self",
  AuthController.authMiddleware,
  LeaveController.createLeave
);

// Update own leave
router.put(
  "/self/:leave_id",
  AuthController.authMiddleware,
  LeaveController.updateLeaveEmployee
);

// Delete own leave
router.delete(
  "/self/:leave_id",
  AuthController.authMiddleware,
  LeaveController.deleteLeave
);

// ==============================
// Admin routes
// ==============================

// Get all leaves (admin only)
router.get(
  "/",
  AuthController.authMiddleware,
  AuthController.authorizeRoles("admin"),
  LeaveController.getAllLeaves
);

// Update any leave (admin only)
router.put(
  "/admin/:leave_id",
  AuthController.authMiddleware,
  AuthController.authorizeRoles("admin"),
  LeaveController.updateLeaveAdmin
);

module.exports = router;
