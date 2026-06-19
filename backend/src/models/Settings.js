const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema(
  {
    // Singleton key — only one document ever exists
    _key: { type: String, default: "site_settings", unique: true },

    // ── Business Info ──────────────────────────────────────────────
    businessName: { type: String, default: "Ramdas Power Innovations", trim: true },
    tagline:      { type: String, default: "", trim: true },
    gstNo:        { type: String, default: "", trim: true },
    phone:        { type: String, default: "", trim: true },
    whatsapp:     { type: String, default: "", trim: true },
    email:        { type: String, default: "", trim: true, lowercase: true },
    address:      { type: String, default: "", trim: true },
    city:         { type: String, default: "Indore", trim: true },
    state:        { type: String, default: "Madhya Pradesh", trim: true },
    pincode:      { type: String, default: "", trim: true },

    // ── Social Media ───────────────────────────────────────────────
    instagram:    { type: String, default: "", trim: true },
    facebook:     { type: String, default: "", trim: true },
    twitter:      { type: String, default: "", trim: true },
    youtube:      { type: String, default: "", trim: true },
    linkedin:     { type: String, default: "", trim: true },

    // ── Map Embed ──────────────────────────────────────────────────
    mapEmbedUrl:  { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Settings", settingsSchema);
