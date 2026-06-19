const mongoose = require("mongoose");

const blogPostSchema = new mongoose.Schema(
  {
    title:          { type: String, required: true, trim: true },
    slug:           { type: String, required: true, unique: true, lowercase: true, trim: true },
    excerpt:        { type: String, trim: true, default: "" },
    content:        { type: String, default: "" },
    category:       { type: mongoose.Schema.Types.ObjectId, ref: "BlogCategory", default: null },
    postType:       { type: String, enum: ["article", "news"], default: "article" },
    image:          { type: String, trim: true, default: "" },
    imagePublicId:  { type: String, trim: true, default: "" },
    tags:           [{ type: String, trim: true }],
    status:         { type: String, enum: ["draft", "published", "archived"], default: "draft" },
    publishedAt:    { type: Date, default: null },
    readTime:       { type: Number, default: 0 },
    // SEO fields
    seoTitle:       { type: String, trim: true, default: "" },
    seoDescription: { type: String, trim: true, default: "" },
    seoKeywords:    { type: String, trim: true, default: "" },
    order:          { type: Number, default: 0 },
    isActive:       { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Auto-calculate read time from content (~200 words/min)
blogPostSchema.pre("save", function (next) {
  if (this.content) {
    const wordCount = this.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    this.readTime = Math.max(1, Math.ceil(wordCount / 200));
  }
  next();
});

module.exports = mongoose.model("BlogPost", blogPostSchema);
