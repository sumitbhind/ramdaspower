const ProductGroup = require("../models/ProductGroup");
const Category     = require("../models/Category");
const Product      = require("../models/Product");

// GET /api/product-groups?category=<categoryId>  — public
const getAllProductGroups = async (req, res, next) => {
  try {
    const filter = { isActive: true };
    if (req.query.category) filter.category = req.query.category;

    const groups = await ProductGroup.find(filter)
      .populate("category", "name slug")
      .sort({ order: 1, name: 1 })
      .select("-__v");

    return res.status(200).json({ status: "success", data: groups });
  } catch (error) {
    next(error);
  }
};

// GET /api/product-groups/:categorySlug/:groupSlug  — public
const getProductGroupBySlug = async (req, res, next) => {
  try {
    const category = await Category.findOne({ slug: req.params.categorySlug });
    if (!category) {
      return res.status(404).json({ status: "error", message: "Category not found" });
    }

    const group = await ProductGroup.findOne({
      slug: req.params.groupSlug,
      category: category._id,
      isActive: true,
    })
      .populate("category", "name slug")
      .select("-__v");

    if (!group) {
      return res.status(404).json({ status: "error", message: "Product group not found" });
    }

    return res.status(200).json({ status: "success", data: group });
  } catch (error) {
    next(error);
  }
};

// POST /api/admin/product-groups  — protected
const createProductGroup = async (req, res, next) => {
  try {
    const { name, slug, category, pageTitle, order } = req.body;
    if (!name || !slug || !category) {
      return res.status(400).json({ status: "error", message: "Name, slug, and category are required" });
    }
    const group = await ProductGroup.create({ name, slug, category, pageTitle, order });
    return res.status(201).json({ status: "success", data: group });
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/product-groups/:id  — protected
const updateProductGroup = async (req, res, next) => {
  try {
    const { name, slug, category, pageTitle, order, isActive } = req.body;
    const group = await ProductGroup.findByIdAndUpdate(
      req.params.id,
      { name, slug, category, pageTitle, order, isActive },
      { new: true, runValidators: true }
    ).select("-__v");

    if (!group) {
      return res.status(404).json({ status: "error", message: "Product group not found" });
    }
    return res.status(200).json({ status: "success", data: group });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/product-groups/:id  — protected (cascades to products)
const deleteProductGroup = async (req, res, next) => {
  try {
    const group = await ProductGroup.findByIdAndDelete(req.params.id);
    if (!group) {
      return res.status(404).json({ status: "error", message: "Product group not found" });
    }
    await Product.deleteMany({ productGroup: group._id });
    return res.status(200).json({ status: "success", message: "Product group and all its products deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProductGroups,
  getProductGroupBySlug,
  createProductGroup,
  updateProductGroup,
  deleteProductGroup,
};
