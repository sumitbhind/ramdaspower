const CareerJob = require("../models/CareerJob");

const getAll = async (req, res, next) => {
  try {
    const filter = req.query.all === "true" ? {} : { isActive: true };
    const data = await CareerJob.find(filter).sort({ order: 1, createdAt: -1 }).select("-__v");
    return res.status(200).json({ status: "success", data });
  } catch (error) { next(error); }
};

const create = async (req, res, next) => {
  try {
    const { title, department, location, type, description, requirements, order } = req.body;
    if (!title) return res.status(400).json({ status: "error", message: "Title required" });
    const item = await CareerJob.create({ title, department, location, type, description, requirements, order });
    return res.status(201).json({ status: "success", data: item });
  } catch (error) { next(error); }
};

const update = async (req, res, next) => {
  try {
    const item = await CareerJob.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).select("-__v");
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });
    return res.status(200).json({ status: "success", data: item });
  } catch (error) { next(error); }
};

const remove = async (req, res, next) => {
  try {
    const item = await CareerJob.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });
    return res.status(200).json({ status: "success", message: "Deleted" });
  } catch (error) { next(error); }
};

module.exports = { getAll, create, update, remove };
