const BlogCategory = require("../models/BlogCategory");

const getAll = async (req, res, next) => {
  try {
    const filter = req.query.all === "true" ? {} : { isActive: true };
    const data = await BlogCategory.find(filter).sort({ order: 1, name: 1 }).select("-__v");
    return res.status(200).json({ status: "success", data });
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    const { name, slug, description, order } = req.body;
    if (!name || !slug) return res.status(400).json({ status: "error", message: "name and slug are required" });
    const item = await BlogCategory.create({ name, slug, description, order });
    return res.status(201).json({ status: "success", data: item });
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    const { name, slug, description, order, isActive } = req.body;
    const item = await BlogCategory.findByIdAndUpdate(
      req.params.id,
      { name, slug, description, order, isActive },
      { new: true, runValidators: true }
    ).select("-__v");
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });
    return res.status(200).json({ status: "success", data: item });
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    const item = await BlogCategory.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });
    return res.status(200).json({ status: "success", message: "Deleted" });
  } catch (err) { next(err); }
};

module.exports = { getAll, create, update, remove };
