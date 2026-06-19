const mongoose = require("mongoose");

const urlRedirectSchema = new mongoose.Schema(
  {
    source:      { type: String, required: true, unique: true, trim: true },
    destination: { type: String, required: true, trim: true },
    type:        { type: Number, enum: [301, 302], default: 301 },
    isActive:    { type: Boolean, default: true },
    hitCount:    { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("UrlRedirect", urlRedirectSchema);
