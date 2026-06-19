const mongoose = require("mongoose");

const schemaMarkupSchema = new mongoose.Schema(
  {
    pageKey:    { type: String, required: true, unique: true, lowercase: true, trim: true },
    pageLabel:  { type: String, trim: true, default: "" },
    schemaType: { type: String, trim: true, default: "Organization" },
    jsonLd:     { type: String, default: "" },
    isActive:   { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SchemaMarkup", schemaMarkupSchema);
