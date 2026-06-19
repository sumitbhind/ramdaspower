const SeoMeta = require("../models/SeoMeta");

// Default pages that always appear
const DEFAULT_PAGES = [
  { pageKey: "home",     pageLabel: "Home" },
  { pageKey: "about",    pageLabel: "About Us" },
  { pageKey: "products", pageLabel: "Products" },
  { pageKey: "contact",  pageLabel: "Contact Us" },
  { pageKey: "careers",  pageLabel: "Careers" },
  { pageKey: "blog",     pageLabel: "Blog" },
];

// GET /api/seo/meta  — seed defaults, return all
const getAll = async (req, res, next) => {
  try {
    // Upsert defaults (insert if not exists)
    await Promise.all(
      DEFAULT_PAGES.map(p =>
        SeoMeta.findOneAndUpdate(
          { pageKey: p.pageKey },
          { $setOnInsert: { pageKey: p.pageKey, pageLabel: p.pageLabel } },
          { upsert: true, new: true, setDefaultsOnInsert: true }
        )
      )
    );
    const data = await SeoMeta.find().sort({ pageKey: 1 }).select("-__v");
    return res.status(200).json({ status: "success", data });
  } catch (err) { next(err); }
};

// PUT /api/seo/meta/:pageKey  — upsert by pageKey
const upsert = async (req, res, next) => {
  try {
    const { pageLabel, title, description, keywords, canonicalUrl,
            ogTitle, ogDescription, ogImage, noIndex } = req.body;
    const item = await SeoMeta.findOneAndUpdate(
      { pageKey: req.params.pageKey },
      { pageLabel, title, description, keywords, canonicalUrl,
        ogTitle, ogDescription, ogImage, noIndex },
      { new: true, upsert: true, runValidators: true }
    ).select("-__v");
    return res.status(200).json({ status: "success", data: item });
  } catch (err) { next(err); }
};

// POST /api/seo/meta  — add custom page
const create = async (req, res, next) => {
  try {
    const { pageKey, pageLabel, title, description, keywords, canonicalUrl,
            ogTitle, ogDescription, ogImage, noIndex } = req.body;
    if (!pageKey) return res.status(400).json({ status: "error", message: "pageKey is required" });
    const item = await SeoMeta.create({ pageKey, pageLabel, title, description, keywords,
      canonicalUrl, ogTitle, ogDescription, ogImage, noIndex });
    return res.status(201).json({ status: "success", data: item });
  } catch (err) { next(err); }
};

// DELETE /api/seo/meta/:pageKey  — only custom pages (not defaults)
const remove = async (req, res, next) => {
  try {
    const defaults = DEFAULT_PAGES.map(p => p.pageKey);
    if (defaults.includes(req.params.pageKey)) {
      return res.status(400).json({ status: "error", message: "Default pages cannot be deleted" });
    }
    await SeoMeta.findOneAndDelete({ pageKey: req.params.pageKey });
    return res.status(200).json({ status: "success", message: "Deleted" });
  } catch (err) { next(err); }
};

module.exports = { getAll, upsert, create, remove };
