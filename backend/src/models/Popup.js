const mongoose = require("mongoose");

const popupSchema = new mongoose.Schema(
  {
    title:        { type: String, required: true, trim: true },
    content:      { type: String, trim: true, default: "" },
    buttonText:   { type: String, trim: true, default: "" },
    buttonLink:   { type: String, trim: true, default: "" },
    image:        { type: String, trim: true, default: "" },
    imagePublicId:{ type: String, trim: true, default: "" },
    type:         { type: String, enum: ["announcement", "discount", "newsletter", "exit-intent"], default: "announcement" },
    triggerDelay: { type: Number, default: 3 },
    bgColor:      { type: String, trim: true, default: "#ffffff" },
    isActive:     { type: Boolean, default: true },
    startDate:    { type: Date, default: null },
    endDate:      { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Popup", popupSchema);
