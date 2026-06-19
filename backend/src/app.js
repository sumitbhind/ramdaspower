const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const enquiryRoutes = require("./routes/enquiryRoutes");
const adminRoutes = require("./routes/adminRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const productGroupRoutes = require("./routes/productGroupRoutes");
const productRoutes = require("./routes/productRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const settingsRoutes   = require("./routes/settingsRoutes");
const panelItemRoutes    = require("./routes/panelItemRoutes");
const panelSectionRoutes = require("./routes/panelSectionRoutes");
const brandRoutes        = require("./routes/brandRoutes");
const cmsRoutes          = require("./routes/cmsRoutes");
const certificationRoutes = require("./routes/certificationRoutes");
const pricelistRoutes    = require("./routes/pricelistRoutes");
const careerRoutes       = require("./routes/careerRoutes");
const quoteRoutes        = require("./routes/quoteRoutes");
const mediaRoutes        = require("./routes/mediaRoutes");
const blogCategoryRoutes  = require("./routes/blogCategoryRoutes");
const blogPostRoutes      = require("./routes/blogPostRoutes");
const seoMetaRoutes       = require("./routes/seoMetaRoutes");
const urlRedirectRoutes   = require("./routes/urlRedirectRoutes");
const schemaMarkupRoutes  = require("./routes/schemaMarkupRoutes");
const newsletterRoutes    = require("./routes/newsletterRoutes");
const popupRoutes         = require("./routes/popupRoutes");
const bannerRoutes        = require("./routes/bannerRoutes");
const teamMemberRoutes    = require("./routes/teamMemberRoutes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

// ─── Security Headers ──────────────────────────────────────────────────────
app.use(helmet());

// ─── CORS ─────────────────────────────────────────────────────────────────
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// ─── Body Parser ──────────────────────────────────────────────────────────
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));


// ─── Health Check ─────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "Ramdas Power Innovations API is running",
    version: "1.0.0",
  });
});

// ─── API Routes ───────────────────────────────────────────────────────────
app.use("/api/admin", adminRoutes);
app.use("/api/enquiry", enquiryRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/product-groups", productGroupRoutes);
app.use("/api/products", productRoutes);
app.use("/api/admin/upload", uploadRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/panel-items",    panelItemRoutes);
app.use("/api/panel-sections", panelSectionRoutes);
app.use("/api/brands",         brandRoutes);
app.use("/api/cms",            cmsRoutes);
app.use("/api/certifications", certificationRoutes);
app.use("/api/pricelist",      pricelistRoutes);
app.use("/api/careers",        careerRoutes);
app.use("/api/quotes",         quoteRoutes);
app.use("/api/media",          mediaRoutes);
app.use("/api/blog-categories", blogCategoryRoutes);
app.use("/api/blog-posts",      blogPostRoutes);
app.use("/api/seo/meta",        seoMetaRoutes);
app.use("/api/seo/redirects",   urlRedirectRoutes);
app.use("/api/seo/schema",      schemaMarkupRoutes);
app.use("/api/newsletter",      newsletterRoutes);
app.use("/api/popups",          popupRoutes);
app.use("/api/banners",         bannerRoutes);
app.use("/api/team-members",    teamMemberRoutes);

// ─── 404 Handler ──────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: `Route ${req.originalUrl} not found`,
  });
});

// ─── Global Error Handler ─────────────────────────────────────────────────
app.use(errorHandler);

module.exports = app;
