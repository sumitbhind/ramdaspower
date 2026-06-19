const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema(
  {
    subject:     { type: String, required: true, trim: true },
    htmlContent: { type: String, default: "" },
    status:      { type: String, enum: ["draft", "sent", "failed"], default: "draft" },
    sentAt:      { type: Date, default: null },
    sentCount:   { type: Number, default: 0 },
    failedCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("NewsletterCampaign", campaignSchema);
