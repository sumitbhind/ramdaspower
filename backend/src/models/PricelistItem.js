const mongoose = require("mongoose");

const pricelistItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    brand: { type: String, trim: true, default: "" },
    pdfUrl: { type: String, trim: true, default: "" },
    pdfPublicId: { type: String, trim: true, default: "" },
    month: { type: String, trim: true, default: "" },
    year: { type: String, trim: true, default: "" },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PricelistItem", pricelistItemSchema);
