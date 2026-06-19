const Brand = require("../models/Brand");

// GET /api/brands  — public
const getAllBrands = async (req, res, next) => {
  try {
    const count = await Brand.countDocuments();
    if (count === 0) {
      await Brand.create({
        name: "Schneider Electric",
        slug: "schneider-electric",
        logo: "/images/logo.png",
        logoPublicId: "",
        description: "Authorized low voltage switchgear manufacturer",
        website: "https://se.com/in",
        order: 1,
        isActive: true
      });
    }

    const filter = req.query.all === "true" ? {} : { isActive: true };
    const brands = await Brand.find(filter).sort({ order: 1, name: 1 }).select("-__v");
    return res.status(200).json({ status: "success", data: brands });
  } catch (error) {
    next(error);
  }
};

// GET /api/brands/:slug  — public
const getBrandBySlug = async (req, res, next) => {
  try {
    const brand = await Brand.findOne({ slug: req.params.slug }).select("-__v");
    if (!brand) return res.status(404).json({ status: "error", message: "Brand not found" });
    return res.status(200).json({ status: "success", data: brand });
  } catch (error) {
    next(error);
  }
};

// POST /api/brands  — protected
const createBrand = async (req, res, next) => {
  try {
    const { name, slug, logo, logoPublicId, description, website, order } = req.body;
    if (!name || !slug) {
      return res.status(400).json({ status: "error", message: "Name and slug are required" });
    }
    const brand = await Brand.create({ name, slug, logo, logoPublicId, description, website, order });
    return res.status(201).json({ status: "success", data: brand });
  } catch (error) {
    next(error);
  }
};

// PUT /api/brands/:id  — protected
const updateBrand = async (req, res, next) => {
  try {
    const { name, slug, logo, logoPublicId, description, website, order, isActive } = req.body;
    const brand = await Brand.findByIdAndUpdate(
      req.params.id,
      { name, slug, logo, logoPublicId, description, website, order, isActive },
      { new: true, runValidators: true }
    ).select("-__v");
    if (!brand) return res.status(404).json({ status: "error", message: "Brand not found" });
    return res.status(200).json({ status: "success", data: brand });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/brands/:id  — protected
const deleteBrand = async (req, res, next) => {
  try {
    const brand = await Brand.findByIdAndDelete(req.params.id);
    if (!brand) return res.status(404).json({ status: "error", message: "Brand not found" });
    return res.status(200).json({ status: "success", message: "Brand deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllBrands, getBrandBySlug, createBrand, updateBrand, deleteBrand };
