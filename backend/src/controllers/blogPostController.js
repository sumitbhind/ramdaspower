const BlogPost = require("../models/BlogPost");
const cloudinary = require("../config/cloudinary");

const getAll = async (req, res, next) => {
  try {
    const { postType, status, category, page = 1, limit = 20, q } = req.query;
    const filter = {};
    if (postType) filter.postType = postType;
    if (status)   filter.status   = status;
    if (category) filter.category = category;
    if (q)        filter.title    = { $regex: q, $options: "i" };

    const skip = (Number(page) - 1) * Number(limit);
    const [data, total] = await Promise.all([
      BlogPost.find(filter)
        .populate("category", "name slug")
        .sort({ order: 1, createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .select("-__v -content"),
      BlogPost.countDocuments(filter),
    ]);

    return res.status(200).json({
      status: "success",
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      data,
    });
  } catch (err) { next(err); }
};

const getOne = async (req, res, next) => {
  try {
    const post = await BlogPost.findById(req.params.id).populate("category", "name slug").select("-__v");
    if (!post) return res.status(404).json({ status: "error", message: "Not found" });
    return res.status(200).json({ status: "success", data: post });
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    const { title, slug, excerpt, content, category, postType, image, imagePublicId,
            tags, status, readTime, seoTitle, seoDescription, seoKeywords, order } = req.body;
    if (!title || !slug) return res.status(400).json({ status: "error", message: "title and slug are required" });

    const publishedAt = status === "published" ? new Date() : null;
    const item = await BlogPost.create({
      title, slug, excerpt, content, category: category || null, postType,
      image, imagePublicId, tags, status, publishedAt, readTime,
      seoTitle, seoDescription, seoKeywords, order,
    });
    return res.status(201).json({ status: "success", data: item });
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    const updates = { ...req.body };
    // Set publishedAt when first publishing
    if (updates.status === "published" && !updates.publishedAt) {
      const existing = await BlogPost.findById(req.params.id).select("status publishedAt");
      if (existing && existing.status !== "published") {
        updates.publishedAt = new Date();
      }
    }
    const item = await BlogPost.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true })
      .populate("category", "name slug")
      .select("-__v");
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });
    return res.status(200).json({ status: "success", data: item });
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    const item = await BlogPost.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });
    if (item.imagePublicId) {
      await cloudinary.uploader.destroy(item.imagePublicId).catch(() => {});
    }
    return res.status(200).json({ status: "success", message: "Deleted" });
  } catch (err) { next(err); }
};

module.exports = { getAll, getOne, create, update, remove };
