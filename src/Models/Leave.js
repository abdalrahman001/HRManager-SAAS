const pool = require("../../db/database.js");

class Leave {
  // Insert new leave record
  static async create({ employee_id, leave_type, start_date, end_date, reason }) {
    const [result] = await pool.query(
      `INSERT INTO leaves (employee_id, leave_type, start_date, end_date, reason, status) 
       VALUES (?, ?, ?, ?, ?, 'pending')`,
      [employee_id, leave_type, start_date, end_date, reason]
    );
    return result;
  }

  // Get all leave records for a specific employee
  static async getByEmployee(employee_id) {
    const [rows] = await pool.query(
      "SELECT * FROM leaves WHERE employee_id = ? ORDER BY start_date DESC",
      [employee_id]
    );
    return rows;
  }

  // Get a leave by its ID
  static async getById(leave_id) {
    const [rows] = await pool.query(
      "SELECT * FROM leaves WHERE leave_id = ?",
      [leave_id]
    );
    return rows[0];
  }

  // Get all leave records (for admins)
  static async getAll() {
    const [rows] = await pool.query(
      "SELECT * FROM leaves ORDER BY start_date DESC"
    );
    return rows;
  }

  // Update leave fields
  static async update(leave_id, updates) {
    const fields = Object.keys(updates)
      .map((key) => `${key} = ?`)
      .join(", ");

    const values = [...Object.values(updates), leave_id];

    const [result] = await pool.query(
      `UPDATE leaves SET ${fields} WHERE leave_id = ?`,
      values
    );
    return result;
  }

  // Delete a leave by ID
  static async delete(leave_id) {
    const [result] = await pool.query(
      "DELETE FROM leaves WHERE leave_id = ?",
      [leave_id]
    );
    return result;
  }
}

module.exports = Leave;
