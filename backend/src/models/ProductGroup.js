const mongoose = require("mongoose");

const productGroupSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product group name is required"],
      trim: true,
      maxlength: [150, "Name cannot exceed 150 characters"],
    },
    slug: {
      type: String,
      required: [true, "Slug is required"],
      trim: true,
      lowercase: true,
      match: [/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"],
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category is required"],
    },
    pageTitle: {
      type: String,
      trim: true,
      maxlength: [150, "Page title cannot exceed 150 characters"],
      default: "",
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// slug must be unique within a category
productGroupSchema.index({ category: 1, slug: 1 }, { unique: true });

module.exports = mongoose.model("ProductGroup", productGroupSchema);
