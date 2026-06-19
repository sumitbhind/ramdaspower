const Enquiry             = require("../models/Enquiry");
const QuoteRequest        = require("../models/QuoteRequest");
const Product             = require("../models/Product");
const Category            = require("../models/Category");
const ProductGroup        = require("../models/ProductGroup");
const MediaFile           = require("../models/MediaFile");
const BlogPost            = require("../models/BlogPost");
const NewsletterSubscriber = require("../models/NewsletterSubscriber");
const PricelistItem       = require("../models/PricelistItem");

const MONTH_NAMES = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

// GET /api/admin/analytics  (protected)
const getAnalytics = async (req, res, next) => {
  try {
    const now        = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekStart  = new Date(now); weekStart.setDate(now.getDate() - 6);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const yearStart  = new Date(now.getFullYear(), now.getMonth() - 11, 1);

    const [
      // ── Enquiry counts ──────────────────────────────────────────────────────
      enqToday, enqWeek, enqMonth, enqTotal,
      enqNew, enqRead, enqReplied,

      // ── Quote counts ────────────────────────────────────────────────────────
      qtoToday, qtoWeek, qtoMonth, qtoTotal,
      qtoNew, qtoRead, qtoQuoted, qtoClosed,

      // ── Content counts ──────────────────────────────────────────────────────
      totalProducts, totalCategories, totalGroups,
      totalMedia, totalBlogs, totalSubscribers, totalPricelist,

      // ── Monthly aggregates (12 months) ──────────────────────────────────────
      enqMonthly, qtoMonthly,

      // ── Recent activity ─────────────────────────────────────────────────────
      recentEnquiries, recentQuotes,
    ] = await Promise.all([
      // Enquiries
      Enquiry.countDocuments({ createdAt: { $gte: todayStart } }),
      Enquiry.countDocuments({ createdAt: { $gte: weekStart } }),
      Enquiry.countDocuments({ createdAt: { $gte: monthStart } }),
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: "new" }),
      Enquiry.countDocuments({ status: "read" }),
      Enquiry.countDocuments({ status: "replied" }),

      // Quotes
      QuoteRequest.countDocuments({ createdAt: { $gte: todayStart } }),
      QuoteRequest.countDocuments({ createdAt: { $gte: weekStart } }),
      QuoteRequest.countDocuments({ createdAt: { $gte: monthStart } }),
      QuoteRequest.countDocuments(),
      QuoteRequest.countDocuments({ status: "new" }),
      QuoteRequest.countDocuments({ status: "read" }),
      QuoteRequest.countDocuments({ status: "quoted" }),
      QuoteRequest.countDocuments({ status: "closed" }),

      // Content
      Product.countDocuments({ isActive: true }),
      Category.countDocuments(),
      ProductGroup.countDocuments(),
      MediaFile.countDocuments(),
      BlogPost.countDocuments(),
      NewsletterSubscriber.countDocuments({ isActive: true }),
      PricelistItem.countDocuments({ isActive: true }),

      // Monthly enquiry trend
      Enquiry.aggregate([
        { $match: { createdAt: { $gte: yearStart } } },
        { $group: { _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } }, count: { $sum: 1 } } },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
      ]),

      // Monthly quote trend
      QuoteRequest.aggregate([
        { $match: { createdAt: { $gte: yearStart } } },
        { $group: { _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } }, count: { $sum: 1 } } },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
      ]),

      // Recent leads
      Enquiry.find().sort({ createdAt: -1 }).limit(6)
        .select("name email phone company_name status createdAt"),
      QuoteRequest.find().sort({ createdAt: -1 }).limit(6)
        .select("name email phone company status createdAt"),
    ]);

    // ── Build 12-month chart data ─────────────────────────────────────────────
    const chart = [];
    for (let i = 11; i >= 0; i--) {
      const d     = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const yr    = d.getFullYear();
      const mo    = d.getMonth() + 1;
      const enq   = enqMonthly.find(m => m._id.year === yr && m._id.month === mo);
      const qto   = qtoMonthly.find(m => m._id.year === yr && m._id.month === mo);
      chart.push({
        name:      MONTH_NAMES[mo - 1],
        enquiries: enq ? enq.count : 0,
        quotes:    qto ? qto.count : 0,
      });
    }

    // ── Merge + sort recent activity ─────────────────────────────────────────
    const recentLeads = [
      ...recentEnquiries.map(e => ({
        _id:         e._id,
        type:        "enquiry",
        name:        e.name,
        email:       e.email,
        phone:       e.phone,
        company:     e.company_name,
        status:      e.status,
        createdAt:   e.createdAt,
      })),
      ...recentQuotes.map(q => ({
        _id:         q._id,
        type:        "quote",
        name:        q.name,
        email:       q.email,
        phone:       q.phone,
        company:     q.company,
        status:      q.status,
        createdAt:   q.createdAt,
      })),
    ]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 8);

    return res.status(200).json({
      status: "success",
      data: {
        leads: {
          today: enqToday  + qtoToday,
          week:  enqWeek   + qtoWeek,
          month: enqMonth  + qtoMonth,
          total: enqTotal  + qtoTotal,
        },
        enquiries: {
          today: enqToday, week: enqWeek, month: enqMonth, total: enqTotal,
          byStatus: { new: enqNew, read: enqRead, replied: enqReplied },
        },
        quotes: {
          today: qtoToday, week: qtoWeek, month: qtoMonth, total: qtoTotal,
          byStatus: { new: qtoNew, read: qtoRead, quoted: qtoQuoted, closed: qtoClosed },
        },
        content: {
          products: totalProducts, categories: totalCategories, groups: totalGroups,
          media: totalMedia, blogs: totalBlogs, subscribers: totalSubscribers,
          pricelist: totalPricelist,
        },
        chart,
        recentLeads,
        generatedAt: now.toISOString(),
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAnalytics };
