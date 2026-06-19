const mongoose = require("mongoose");

const careerJobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    department: { type: String, trim: true, default: "" },
    location: { type: String, trim: true, default: "" },
    type: { type: String, enum: ["Full-time", "Part-time", "Contract", "Internship"], default: "Full-time" },
    description: { type: String, trim: true, default: "" },
    requirements: { type: [String], default: [] },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("CareerJob", careerJobSchema);
