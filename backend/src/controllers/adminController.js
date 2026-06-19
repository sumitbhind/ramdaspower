const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const Enquiry = require("../models/Enquiry");
const Product = require("../models/Product");
const Category = require("../models/Category");
const ProductGroup = require("../models/ProductGroup");
const { setOtp, verifyOtp: checkOtp, clearOtp } = require("../utils/otpStore");
const { sendOtpSms } = require("../utils/smsSender");

const signToken = (id, username) => {
  return jwt.sign({ id, username }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/admin/login
// ─────────────────────────────────────────────────────────────────────────────
const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        status: "error",
        message: "Username and password are required",
      });
    }

    const admin = await Admin.findOne({ username }).select("+password");

    if (!admin || !(await admin.comparePassword(password))) {
      return res.status(401).json({
        status: "error",
        message: "Invalid username or password",
      });
    }

    const token = signToken(admin._id, admin.username);

    return res.status(200).json({
      status: "success",
      token,
      data: {
        id: admin._id,
        username: admin.username,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/admin/me  (protected — verify token is still valid)
// ─────────────────────────────────────────────────────────────────────────────
const getMe = async (req, res) => {
  return res.status(200).json({
    status: "success",
    data: {
      id: req.admin.id,
      username: req.admin.username,
    },
  });
};

// ─────────────────────────────────────────────────────────────────────────────
// PUT /api/admin/change-password  (protected)
// ─────────────────────────────────────────────────────────────────────────────
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ status: "error", message: "Current and new password are required" });
    }
    if (newPassword.length < 8) {
      return res.status(400).json({ status: "error", message: "New password must be at least 8 characters" });
    }

    const admin = await Admin.findById(req.admin.id).select("+password");
    if (!admin || !(await admin.comparePassword(currentPassword))) {
      return res.status(401).json({ status: "error", message: "Current password is incorrect" });
    }

    admin.password = newPassword;
    await admin.save(); // pre-save hook hashes the new password

    return res.status(200).json({ status: "success", message: "Password changed successfully" });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// PUT /api/admin/change-username  (protected)
// ─────────────────────────────────────────────────────────────────────────────
const changeUsername = async (req, res, next) => {
  try {
    const { newUsername } = req.body;

    if (!newUsername || newUsername.trim().length < 3) {
      return res.status(400).json({ status: "error", message: "Username must be at least 3 characters" });
    }

    const admin = await Admin.findByIdAndUpdate(
      req.admin.id,
      { username: newUsername.trim().toLowerCase() },
      { new: true, runValidators: true }
    );

    const token = signToken(admin._id, admin.username);

    return res.status(200).json({
      status: "success",
      message: "Username updated",
      token, // new token with updated username
      data: { id: admin._id, username: admin.username },
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/admin/stats  (protected)
// Dashboard overview stats + monthly enquiry graph data
// ─────────────────────────────────────────────────────────────────────────────
const getDashboardStats = async (req, res, next) => {
  try {
    const now = new Date();
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

    const [totalProducts, totalCategories, totalGroups, totalEnquiries, newEnquiries, monthlyData] =
      await Promise.all([
        Product.countDocuments({ isActive: true }),
        Category.countDocuments(),
        ProductGroup.countDocuments(),
        Enquiry.countDocuments(),
        Enquiry.countDocuments({ status: "new" }),
        Enquiry.aggregate([
          { $match: { createdAt: { $gte: sixMonthsAgo } } },
          {
            $group: {
              _id: {
                year: { $year: "$createdAt" },
                month: { $month: "$createdAt" },
              },
              count: { $sum: 1 },
            },
          },
          { $sort: { "_id.year": 1, "_id.month": 1 } },
        ]),
      ]);

    // Build last 6 months labels + fill missing months with 0
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({ year: d.getFullYear(), month: d.getMonth() + 1 });
    }

    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const graph = months.map(({ year, month }) => {
      const found = monthlyData.find((m) => m._id.year === year && m._id.month === month);
      return { name: monthNames[month - 1], leads: found ? found.count : 0 };
    });

    return res.status(200).json({
      status: "success",
      data: {
        totalProducts,
        totalCategories,
        totalGroups,
        totalEnquiries,
        newEnquiries,
        graph,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/admin/request-otp
// Validate credentials → generate OTP → send SMS
// ─────────────────────────────────────────────────────────────────────────────
const requestOtp = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ status: "error", message: "Username aur password dono required hain" });
    }

    const admin = await Admin.findOne({ username: username.toLowerCase().trim() }).select("+password");

    if (!admin || !(await admin.comparePassword(password))) {
      return res.status(401).json({ status: "error", message: "Invalid username or password" });
    }

    if (!admin.isActive) {
      return res.status(403).json({ status: "error", message: "Account deactivated. Contact super admin." });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000);
    setOtp(username, otp);

    const phone = process.env.ADMIN_OTP_PHONE;
    if (!phone) {
      return res.status(500).json({ status: "error", message: "OTP phone number configured nahi hai" });
    }

    await sendOtpSms(phone, otp);

    return res.status(200).json({
      status: "success",
      message: `OTP sent to registered number ending in ${String(phone).slice(-4)}`,
    });
  } catch (err) {
    next(err);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/admin/verify-otp
// Verify OTP → return JWT token
// ─────────────────────────────────────────────────────────────────────────────
const verifyOtp = async (req, res, next) => {
  try {
    const { username, otp } = req.body;

    if (!username || !otp) {
      return res.status(400).json({ status: "error", message: "Username aur OTP dono required hain" });
    }

    const result = checkOtp(username, otp);
    if (!result.valid) {
      return res.status(401).json({ status: "error", message: result.reason });
    }

    const admin = await Admin.findOne({ username: username.toLowerCase().trim() });
    if (!admin) {
      return res.status(404).json({ status: "error", message: "Admin not found" });
    }

    const token = signToken(admin._id, admin.username);

    return res.status(200).json({
      status: "success",
      token,
      data: { id: admin._id, username: admin.username },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { login, getMe, changePassword, changeUsername, getDashboardStats, requestOtp, verifyOtp };
