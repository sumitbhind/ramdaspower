const PanelSection = require("../models/PanelSection");
const PanelItem   = require("../models/PanelItem");

// GET /api/panel-sections  — public
const getAllSections = async (req, res, next) => {
  try {
    const sections = await PanelSection.find().sort({ order: 1, name: 1 }).select("-__v");
    return res.status(200).json({ status: "success", data: sections });
  } catch (error) { next(error); }
};

// POST /api/panel-sections  — protected
const createSection = async (req, res, next) => {
  try {
    const { name, slug, order } = req.body;
    if (!name || !slug) {
      return res.status(400).json({ status: "error", message: "Name and slug are required" });
    }
    const section = await PanelSection.create({ name, slug, order });
    return res.status(201).json({ status: "success", data: section });
  } catch (error) { next(error); }
};

// DELETE /api/panel-sections/:id  — protected (cascade deletes items)
const deleteSection = async (req, res, next) => {
  try {
    const section = await PanelSection.findByIdAndDelete(req.params.id);
    if (!section) return res.status(404).json({ status: "error", message: "Section not found" });
    await PanelItem.deleteMany({ section: section.slug });
    return res.status(200).json({ status: "success", message: "Section and its items deleted" });
  } catch (error) { next(error); }
};

module.exports = { getAllSections, createSection, deleteSection };
