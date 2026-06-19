const Category     = require("../models/Category");
const ProductGroup = require("../models/ProductGroup");
const Product      = require("../models/Product");

// GET /api/categories  — public
const getAllCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({ isActive: true })
      .sort({ order: 1, name: 1 })
      .select("-__v");
    return res.status(200).json({ status: "success", data: categories });
  } catch (error) {
    next(error);
  }
};

// GET /api/categories/:slug  — public
const getCategoryBySlug = async (req, res, next) => {
  try {
    const category = await Category.findOne({ slug: req.params.slug, isActive: true }).select("-__v");
    if (!category) {
      return res.status(404).json({ status: "error", message: "Category not found" });
    }
    return res.status(200).json({ status: "success", data: category });
  } catch (error) {
    next(error);
  }
};

// POST /api/admin/categories  — protected
const createCategory = async (req, res, next) => {
  try {
    const { name, slug, description, order } = req.body;
    if (!name || !slug) {
      return res.status(400).json({ status: "error", message: "Name and slug are required" });
    }
    const category = await Category.create({ name, slug, description, order });
    return res.status(201).json({ status: "success", data: category });
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/categories/:id  — protected
const updateCategory = async (req, res, next) => {
  try {
    const { name, slug, description, order, isActive } = req.body;
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { name, slug, description, order, isActive },
      { new: true, runValidators: true }
    ).select("-__v");
    if (!category) {
      return res.status(404).json({ status: "error", message: "Category not found" });
    }
    return res.status(200).json({ status: "success", data: category });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/categories/:id  — protected (cascades to groups + products)
const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({ status: "error", message: "Category not found" });
    }
    const groups = await ProductGroup.find({ category: category._id }).select("_id");
    const groupIds = groups.map((g) => g._id);
    await Product.deleteMany({ productGroup: { $in: groupIds } });
    await ProductGroup.deleteMany({ category: category._id });
    return res.status(200).json({ status: "success", message: "Category and all its data deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllCategories, getCategoryBySlug, createCategory, updateCategory, deleteCategory };
