const mongoose = require("mongoose");

const panelItemSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, trim: true, default: "" },
    section:     { type: String, required: true, trim: true },
    order:       { type: Number, default: 0 },
    isActive:    { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PanelItem", panelItemSchema);
