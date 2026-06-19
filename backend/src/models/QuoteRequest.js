const mongoose = require("mongoose");

const productLineSchema = new mongoose.Schema(
  {
    name:     { type: String, trim: true, default: "" },
    quantity: { type: String, trim: true, default: "" },
  },
  { _id: false }
);

const quoteRequestSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true, trim: true, maxlength: 100 },
    email:       { type: String, required: true, trim: true, lowercase: true },
    phone:       { type: String, required: true, trim: true },
    company:     { type: String, trim: true, default: "" },
    products:    { type: [productLineSchema], default: [] },
    budget:      { type: String, trim: true, default: "" },
    message:     { type: String, trim: true, default: "" },
    status:      { type: String, enum: ["new", "read", "quoted", "closed"], default: "new" },
    notes:       { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("QuoteRequest", quoteRequestSchema);
