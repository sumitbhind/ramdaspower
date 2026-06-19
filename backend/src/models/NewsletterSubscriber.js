const mongoose = require("mongoose");

const subscriberSchema = new mongoose.Schema(
  {
    email:   { type: String, required: true, unique: true, lowercase: true, trim: true },
    name:    { type: String, trim: true, default: "" },
    source:  { type: String, trim: true, default: "website" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("NewsletterSubscriber", subscriberSchema);
