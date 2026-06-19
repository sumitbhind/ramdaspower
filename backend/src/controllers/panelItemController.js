const PanelItem = require("../models/PanelItem");

// GET /api/admin/panel-items?section=manufacturer  — protected (all items)
const getAllPanelItemsAdmin = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.section) filter.section = req.query.section;
    const items = await PanelItem.find(filter).sort({ order: 1, createdAt: 1 }).select("-__v");
    return res.status(200).json({ status: "success", data: items });
  } catch (error) { next(error); }
};

// GET /api/panel-items?section=manufacturer  — public (isActive: true only)
const getPanelItems = async (req, res, next) => {
  try {
    const filter = { isActive: true };
    if (req.query.section) filter.section = req.query.section;
    const items = await PanelItem.find(filter).sort({ order: 1, createdAt: 1 }).select("-__v");
    return res.status(200).json({ status: "success", data: items });
  } catch (error) { next(error); }
};

// POST /api/panel-items  — protected
const createPanelItem = async (req, res, next) => {
  try {
    const { title, description, section, order } = req.body;
    if (!title || !section) {
      return res.status(400).json({ status: "error", message: "Title and section are required" });
    }
    const item = await PanelItem.create({ title, description, section, order });
    return res.status(201).json({ status: "success", data: item });
  } catch (error) { next(error); }
};

// PUT /api/panel-items/:id  — protected
const updatePanelItem = async (req, res, next) => {
  try {
    const { title, description, order, isActive } = req.body;
    const item = await PanelItem.findByIdAndUpdate(
      req.params.id,
      { title, description, order, isActive },
      { new: true, runValidators: true }
    ).select("-__v");
    if (!item) return res.status(404).json({ status: "error", message: "Item not found" });
    return res.status(200).json({ status: "success", data: item });
  } catch (error) { next(error); }
};

// DELETE /api/panel-items/:id  — protected
const deletePanelItem = async (req, res, next) => {
  try {
    const item = await PanelItem.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ status: "error", message: "Item not found" });
    return res.status(200).json({ status: "success", message: "Item deleted" });
  } catch (error) { next(error); }
};

module.exports = { getAllPanelItemsAdmin, getPanelItems, createPanelItem, updatePanelItem, deletePanelItem };
