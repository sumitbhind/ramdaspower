const Product = require("../models/Product");
const ProductGroup = require("../models/ProductGroup");
const Category = require("../models/Category");

// GET /api/products?groupId=<id>  — public
const getAllProducts = async (req, res, next) => {
  try {
    const filter = { isActive: true };
    if (req.query.groupId) filter.productGroup = req.query.groupId;

    const products = await Product.find(filter)
      .populate({ path: "productGroup", select: "name slug", populate: { path: "category", select: "name slug" } })
      .sort({ order: 1, name: 1 })
      .select("-__v");

    return res.status(200).json({ status: "success", data: products });
  } catch (error) {
    next(error);
  }
};

// GET /api/products/:categorySlug/:groupSlug  — public (returns all products for a page)
const getProductsByGroupSlug = async (req, res, next) => {
  try {
    const category = await Category.findOne({ slug: req.params.categorySlug });
    if (!category) {
      return res.status(404).json({ status: "error", message: "Category not found" });
    }

    const group = await ProductGroup.findOne({
      slug: req.params.groupSlug,
      category: category._id,
      isActive: true,
    });
    if (!group) {
      return res.status(404).json({ status: "error", message: "Product group not found" });
    }

    const products = await Product.find({ productGroup: group._id, isActive: true })
      .sort({ order: 1, name: 1 })
      .select("-__v -productGroup");

    return res.status(200).json({
      status: "success",
      pageTitle: group.pageTitle || group.name,
      category: { name: category.name, slug: category.slug },
      group: { name: group.name, slug: group.slug },
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/products/item/:id  — public
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, isActive: true })
      .populate({ path: "productGroup", select: "name slug", populate: { path: "category", select: "name slug" } })
      .select("-__v");
    if (!product) {
      return res.status(404).json({ status: "error", message: "Product not found" });
    }
    return res.status(200).json({ status: "success", data: product });
  } catch (error) {
    next(error);
  }
};

// POST /api/admin/products  — protected
const createProduct = async (req, res, next) => {
  try {
    const { name, productGroup, image, imageAlt, features, applications, badges, order } = req.body;
    if (!name || !productGroup) {
      return res.status(400).json({ status: "error", message: "Name and productGroup are required" });
    }
    const product = await Product.create({
      name, productGroup, image, imageAlt, features, applications, badges, order,
    });
    return res.status(201).json({ status: "success", data: product });
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/products/:id  — protected
const updateProduct = async (req, res, next) => {
  try {
    const { name, productGroup, image, imageAlt, features, applications, badges, order, isActive } = req.body;
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { name, productGroup, image, imageAlt, features, applications, badges, order, isActive },
      { new: true, runValidators: true }
    ).select("-__v");
    if (!product) {
      return res.status(404).json({ status: "error", message: "Product not found" });
    }
    return res.status(200).json({ status: "success", data: product });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/products/:id  — protected
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ status: "error", message: "Product not found" });
    }
    return res.status(200).json({ status: "success", message: "Product deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProducts,
  getProductsByGroupSlug,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
