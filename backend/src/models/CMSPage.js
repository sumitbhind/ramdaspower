const mongoose = require("mongoose");

// One document per section (about, company-profile, etc.)
const cmsPageSchema = new mongoose.Schema(
  {
    section: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("CMSPage", cmsPageSchema);
