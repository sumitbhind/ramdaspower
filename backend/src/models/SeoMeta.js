const mongoose = require("mongoose");

const seoMetaSchema = new mongoose.Schema(
  {
    // Unique page identifier e.g. "home", "about", "contact", "products", "blog"
    pageKey:        { type: String, required: true, unique: true, lowercase: true, trim: true },
    pageLabel:      { type: String, trim: true, default: "" },
    title:          { type: String, trim: true, default: "" },
    description:    { type: String, trim: true, default: "" },
    keywords:       { type: String, trim: true, default: "" },
    canonicalUrl:   { type: String, trim: true, default: "" },
    ogTitle:        { type: String, trim: true, default: "" },
    ogDescription:  { type: String, trim: true, default: "" },
    ogImage:        { type: String, trim: true, default: "" },
    noIndex:        { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SeoMeta", seoMetaSchema);
