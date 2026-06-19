const mongoose = require("mongoose");

const bannerSchema = new mongoose.Schema(
  {
    title:        { type: String, required: true, trim: true },
    subtitle:     { type: String, trim: true, default: "" },
    image:        { type: String, trim: true, default: "" },
    imagePublicId:{ type: String, trim: true, default: "" },
    link:         { type: String, trim: true, default: "" },
    buttonText:   { type: String, trim: true, default: "" },
    position:     { type: String, enum: ["hero", "promotional", "sidebar", "footer"], default: "hero" },
    bgColor:      { type: String, trim: true, default: "#f26b31" },
    order:        { type: Number, default: 0 },
    isActive:     { type: Boolean, default: true },
    startDate:    { type: Date, default: null },
    endDate:      { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Banner", bannerSchema);
