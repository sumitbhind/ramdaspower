const Enquiry = require("../models/Enquiry");
const transporter = require("../config/mailer");
const { getEnquiryEmailHTML } = require("../utils/emailTemplate");

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/enquiry
// Save enquiry to MongoDB + send email notification
// ─────────────────────────────────────────────────────────────────────────────
const submitEnquiry = async (req, res, next) => {
  try {
    const { name, email, phone, company_name, message } = req.body;

    // 1. Save to MongoDB
    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      company_name,
      message,
    });

    // 2. Send email notification (non-blocking — don't fail if email fails)
    const mailOptions = {
      from: `"${process.env.MAIL_FROM_NAME}" <${process.env.MAIL_FROM}>`,
      to: process.env.MAIL_TO,
      bcc: process.env.MAIL_BCC,
      subject: `New Enquiry from ${name} — Ramdas Power Innovations`,
      html: getEnquiryEmailHTML({ name, email, phone, company_name, message }),
    };

    transporter.sendMail(mailOptions, (mailError) => {
      if (mailError) {
        console.error("[MAILER] Failed to send email:", mailError.message);
      } else {
        console.log(`[MAILER] Email sent for enquiry ID: ${enquiry._id}`);
      }
    });

    // 3. Respond to client
    return res.status(201).json({
      status: "success",
      message: "Your enquiry has been submitted successfully. We will get back to you soon.",
      data: {
        id: enquiry._id,
        name: enquiry.name,
        email: enquiry.email,
        createdAt: enquiry.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/enquiry
// Get all enquiries (sorted newest first)
// ─────────────────────────────────────────────────────────────────────────────
const getAllEnquiries = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;

    const filter = {};
    if (status) filter.status = status;

    const skip = (Number(page) - 1) * Number(limit);

    const [enquiries, total] = await Promise.all([
      Enquiry.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .select("-__v"),
      Enquiry.countDocuments(filter),
    ]);

    return res.status(200).json({
      status: "success",
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      data: enquiries,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// PATCH /api/enquiry/:id/status
// Update enquiry status (new → read → replied)
// ─────────────────────────────────────────────────────────────────────────────
const updateEnquiryStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ["new", "read", "replied"];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        status: "error",
        message: `Status must be one of: ${allowedStatuses.join(", ")}`,
      });
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    ).select("-__v");

    if (!enquiry) {
      return res.status(404).json({
        status: "error",
        message: "Enquiry not found",
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Enquiry status updated",
      data: enquiry,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { submitEnquiry, getAllEnquiries, updateEnquiryStatus };
