const Settings = require("../models/Settings");

const ALLOWED_FIELDS = [
  "businessName", "tagline", "gstNo", "phone", "whatsapp",
  "email", "address", "city", "state", "pincode",
  "instagram", "facebook", "twitter", "youtube", "linkedin",
  "mapEmbedUrl",
];

// GET /api/settings  — public (frontend uses this for footer, contact page etc.)
const getSettings = async (req, res, next) => {
  try {
    let settings = await Settings.findOne({ _key: "site_settings" }).select("-__v -_key");
    if (!settings) {
      // Auto-create with defaults on first access
      settings = await Settings.create({});
    }
    return res.status(200).json({ status: "success", data: settings });
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/settings  — protected
const updateSettings = async (req, res, next) => {
  try {
    const update = {};
    for (const field of ALLOWED_FIELDS) {
      if (req.body[field] !== undefined) update[field] = req.body[field];
    }

    const settings = await Settings.findOneAndUpdate(
      { _key: "site_settings" },
      { $set: update },
      { new: true, upsert: true, runValidators: true }
    ).select("-__v -_key");

    return res.status(200).json({ status: "success", data: settings });
  } catch (error) {
    next(error);
  }
};

module.exports = { getSettings, updateSettings };
