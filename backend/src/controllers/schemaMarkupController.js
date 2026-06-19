const SchemaMarkup = require("../models/SchemaMarkup");

const getAll = async (req, res, next) => {
  try {
    const data = await SchemaMarkup.find().sort({ pageKey: 1 }).select("-__v");
    return res.status(200).json({ status: "success", data });
  } catch (err) { next(err); }
};

const upsert = async (req, res, next) => {
  try {
    const { pageLabel, schemaType, jsonLd, isActive } = req.body;
    const item = await SchemaMarkup.findOneAndUpdate(
      { pageKey: req.params.pageKey },
      { pageLabel, schemaType, jsonLd, isActive },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    ).select("-__v");
    return res.status(200).json({ status: "success", data: item });
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    const { pageKey, pageLabel, schemaType, jsonLd } = req.body;
    if (!pageKey) return res.status(400).json({ status: "error", message: "pageKey is required" });
    const item = await SchemaMarkup.create({ pageKey, pageLabel, schemaType, jsonLd });
    return res.status(201).json({ status: "success", data: item });
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    const item = await SchemaMarkup.findOneAndDelete({ pageKey: req.params.pageKey });
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });
    return res.status(200).json({ status: "success", message: "Deleted" });
  } catch (err) { next(err); }
};

module.exports = { getAll, upsert, create, remove };
