const NewsletterSubscriber = require("../models/NewsletterSubscriber");
const NewsletterCampaign   = require("../models/NewsletterCampaign");
const mailer               = require("../config/mailer");

// ── Subscribers ──────────────────────────────────────────────────────────────

// GET /api/newsletter/subscribers
const getSubscribers = async (req, res, next) => {
  try {
    const { page = 1, limit = 50, q } = req.query;
    const filter = {};
    if (q) filter.$or = [
      { email: { $regex: q, $options: "i" } },
      { name:  { $regex: q, $options: "i" } },
    ];
    const skip = (Number(page) - 1) * Number(limit);
    const [data, total] = await Promise.all([
      NewsletterSubscriber.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).select("-__v"),
      NewsletterSubscriber.countDocuments(filter),
    ]);
    return res.status(200).json({ status: "success", total, page: Number(page), pages: Math.ceil(total / Number(limit)), data });
  } catch (err) { next(err); }
};

// POST /api/newsletter/subscribe  (public — from website)
const subscribe = async (req, res, next) => {
  try {
    const { email, name, source } = req.body;
    if (!email) return res.status(400).json({ status: "error", message: "Email is required" });
    const existing = await NewsletterSubscriber.findOne({ email });
    if (existing) {
      if (!existing.isActive) {
        existing.isActive = true;
        await existing.save();
        return res.status(200).json({ status: "success", message: "Re-subscribed successfully" });
      }
      return res.status(409).json({ status: "error", message: "Already subscribed" });
    }
    const sub = await NewsletterSubscriber.create({ email, name, source: source || "website" });
    return res.status(201).json({ status: "success", message: "Subscribed successfully", data: sub });
  } catch (err) { next(err); }
};

// PATCH /api/newsletter/subscribers/:id/toggle
const toggleSubscriber = async (req, res, next) => {
  try {
    const sub = await NewsletterSubscriber.findById(req.params.id);
    if (!sub) return res.status(404).json({ status: "error", message: "Not found" });
    sub.isActive = !sub.isActive;
    await sub.save();
    return res.status(200).json({ status: "success", data: sub });
  } catch (err) { next(err); }
};

// DELETE /api/newsletter/subscribers/:id
const deleteSubscriber = async (req, res, next) => {
  try {
    await NewsletterSubscriber.findByIdAndDelete(req.params.id);
    return res.status(200).json({ status: "success", message: "Deleted" });
  } catch (err) { next(err); }
};

// ── Campaigns ────────────────────────────────────────────────────────────────

// GET /api/newsletter/campaigns
const getCampaigns = async (req, res, next) => {
  try {
    const data = await NewsletterCampaign.find().sort({ createdAt: -1 }).select("-htmlContent -__v");
    return res.status(200).json({ status: "success", data });
  } catch (err) { next(err); }
};

// GET /api/newsletter/campaigns/:id
const getCampaign = async (req, res, next) => {
  try {
    const item = await NewsletterCampaign.findById(req.params.id).select("-__v");
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });
    return res.status(200).json({ status: "success", data: item });
  } catch (err) { next(err); }
};

// POST /api/newsletter/campaigns
const createCampaign = async (req, res, next) => {
  try {
    const { subject, htmlContent } = req.body;
    if (!subject) return res.status(400).json({ status: "error", message: "Subject is required" });
    const item = await NewsletterCampaign.create({ subject, htmlContent });
    return res.status(201).json({ status: "success", data: item });
  } catch (err) { next(err); }
};

// PUT /api/newsletter/campaigns/:id
const updateCampaign = async (req, res, next) => {
  try {
    const { subject, htmlContent } = req.body;
    const item = await NewsletterCampaign.findByIdAndUpdate(
      req.params.id,
      { subject, htmlContent },
      { new: true }
    ).select("-__v");
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });
    return res.status(200).json({ status: "success", data: item });
  } catch (err) { next(err); }
};

// DELETE /api/newsletter/campaigns/:id
const deleteCampaign = async (req, res, next) => {
  try {
    await NewsletterCampaign.findByIdAndDelete(req.params.id);
    return res.status(200).json({ status: "success", message: "Deleted" });
  } catch (err) { next(err); }
};

// POST /api/newsletter/campaigns/:id/send
const sendCampaign = async (req, res, next) => {
  try {
    const campaign = await NewsletterCampaign.findById(req.params.id);
    if (!campaign) return res.status(404).json({ status: "error", message: "Campaign not found" });
    if (campaign.status === "sent") return res.status(400).json({ status: "error", message: "Already sent" });

    const subscribers = await NewsletterSubscriber.find({ isActive: true }).select("email name");
    if (!subscribers.length) return res.status(400).json({ status: "error", message: "No active subscribers" });

    // Respond immediately, send in background
    res.status(200).json({ status: "success", message: `Sending to ${subscribers.length} subscribers...`, total: subscribers.length });

    let sentCount = 0;
    let failedCount = 0;
    for (const sub of subscribers) {
      try {
        await mailer.sendMail({
          from: `"Ramdas Power Innovations" <${process.env.SMTP_USER}>`,
          to: sub.email,
          subject: campaign.subject,
          html: campaign.htmlContent || `<p>${campaign.subject}</p>`,
        });
        sentCount++;
      } catch { failedCount++; }
    }

    campaign.status      = sentCount > 0 ? "sent" : "failed";
    campaign.sentAt      = new Date();
    campaign.sentCount   = sentCount;
    campaign.failedCount = failedCount;
    await campaign.save();
  } catch (err) { next(err); }
};

module.exports = {
  getSubscribers, subscribe, toggleSubscriber, deleteSubscriber,
  getCampaigns, getCampaign, createCampaign, updateCampaign, deleteCampaign, sendCampaign,
};
