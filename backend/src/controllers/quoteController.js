const QuoteRequest = require("../models/QuoteRequest");

// GET /api/quotes  — protected
const getAll = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const skip = (Number(page) - 1) * Number(limit);
    const [data, total] = await Promise.all([
      QuoteRequest.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).select("-__v"),
      QuoteRequest.countDocuments(filter),
    ]);

    return res.status(200).json({
      status: "success",
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      data,
    });
  } catch (error) { next(error); }
};

// POST /api/quotes  — public (from website quote form)
const create = async (req, res, next) => {
  try {
    const { name, email, phone, company, products, budget, message } = req.body;
    if (!name || !email || !phone) {
      return res.status(400).json({ status: "error", message: "Name, email and phone are required" });
    }
    const item = await QuoteRequest.create({ name, email, phone, company, products, budget, message });
    return res.status(201).json({ status: "success", data: item });
  } catch (error) { next(error); }
};

// PATCH /api/quotes/:id/status  — protected
const updateStatus = async (req, res, next) => {
  try {
    const { status, notes } = req.body;
    const allowed = ["new", "read", "quoted", "closed"];
    if (status && !allowed.includes(status)) {
      return res.status(400).json({ status: "error", message: `Status must be one of: ${allowed.join(", ")}` });
    }
    const update = {};
    if (status) update.status = status;
    if (notes !== undefined) update.notes = notes;

    const item = await QuoteRequest.findByIdAndUpdate(req.params.id, update, { new: true }).select("-__v");
    if (!item) return res.status(404).json({ status: "error", message: "Quote request not found" });
    return res.status(200).json({ status: "success", data: item });
  } catch (error) { next(error); }
};

// DELETE /api/quotes/:id  — protected
const remove = async (req, res, next) => {
  try {
    const item = await QuoteRequest.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });
    return res.status(200).json({ status: "success", message: "Deleted" });
  } catch (error) { next(error); }
};

module.exports = { getAll, create, updateStatus, remove };
