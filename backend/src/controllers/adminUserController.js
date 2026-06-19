const Admin = require("../models/Admin");

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/admin/users  — list all admin accounts
// ─────────────────────────────────────────────────────────────────────────────
const getAdminUsers = async (req, res, next) => {
  try {
    const admins = await Admin.find().sort({ createdAt: 1 }).select("-password");
    return res.status(200).json({ status: "success", data: admins });
  } catch (err) {
    next(err);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/admin/users  — create new admin account
// ─────────────────────────────────────────────────────────────────────────────
const createAdminUser = async (req, res, next) => {
  try {
    const { username, password, name, email, role } = req.body;

    if (!username || !password) {
      return res.status(400).json({ status: "error", message: "Username and password are required" });
    }
    if (password.length < 8) {
      return res.status(400).json({ status: "error", message: "Password must be at least 8 characters" });
    }

    const exists = await Admin.findOne({ username: username.toLowerCase().trim() });
    if (exists) {
      return res.status(409).json({ status: "error", message: "Username already taken" });
    }

    const admin = await Admin.create({
      username: username.toLowerCase().trim(),
      password,
      name:  name  || "",
      email: email || "",
      role:  role  || "admin",
    });

    return res.status(201).json({
      status: "success",
      data: { _id: admin._id, username: admin.username, name: admin.name, email: admin.email, role: admin.role, isActive: admin.isActive, createdAt: admin.createdAt },
    });
  } catch (err) {
    next(err);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// PUT /api/admin/users/:id  — update name/email/role/avatar
// ─────────────────────────────────────────────────────────────────────────────
const updateAdminUser = async (req, res, next) => {
  try {
    const { name, email, role, avatar } = req.body;

    const admin = await Admin.findByIdAndUpdate(
      req.params.id,
      { ...(name  !== undefined && { name }),
        ...(email !== undefined && { email: email.toLowerCase().trim() }),
        ...(role  !== undefined && { role }),
        ...(avatar !== undefined && { avatar }),
      },
      { new: true, runValidators: true, select: "-password" }
    );

    if (!admin) return res.status(404).json({ status: "error", message: "Admin not found" });

    return res.status(200).json({ status: "success", data: admin });
  } catch (err) {
    next(err);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// PATCH /api/admin/users/:id/toggle  — toggle isActive
// ─────────────────────────────────────────────────────────────────────────────
const toggleAdminUser = async (req, res, next) => {
  try {
    // Prevent self-deactivation
    if (req.params.id === String(req.admin.id)) {
      return res.status(400).json({ status: "error", message: "Cannot deactivate your own account" });
    }

    const admin = await Admin.findById(req.params.id).select("-password");
    if (!admin) return res.status(404).json({ status: "error", message: "Admin not found" });

    admin.isActive = !admin.isActive;
    await admin.save();

    return res.status(200).json({ status: "success", data: admin });
  } catch (err) {
    next(err);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// DELETE /api/admin/users/:id  — delete admin account
// ─────────────────────────────────────────────────────────────────────────────
const deleteAdminUser = async (req, res, next) => {
  try {
    // Prevent self-deletion
    if (req.params.id === String(req.admin.id)) {
      return res.status(400).json({ status: "error", message: "Cannot delete your own account" });
    }

    const admin = await Admin.findByIdAndDelete(req.params.id);
    if (!admin) return res.status(404).json({ status: "error", message: "Admin not found" });

    return res.status(200).json({ status: "success", message: "Admin deleted" });
  } catch (err) {
    next(err);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/admin/users/:id/reset-password  — set a new password for an account
// ─────────────────────────────────────────────────────────────────────────────
const resetAdminPassword = async (req, res, next) => {
  try {
    const { newPassword } = req.body;
    if (!newPassword || newPassword.length < 8) {
      return res.status(400).json({ status: "error", message: "New password must be at least 8 characters" });
    }

    const admin = await Admin.findById(req.params.id);
    if (!admin) return res.status(404).json({ status: "error", message: "Admin not found" });

    admin.password = newPassword; // pre-save hook will hash it
    await admin.save();

    return res.status(200).json({ status: "success", message: "Password reset successfully" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAdminUsers, createAdminUser, updateAdminUser, toggleAdminUser, deleteAdminUser, resetAdminPassword };
