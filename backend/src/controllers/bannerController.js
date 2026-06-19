const Banner   = require("../models/Banner");
const cloudinary = require("../config/cloudinary");

const getAll = async (req, res, next) => {
  try {
    const count = await Banner.countDocuments();
    if (count === 0) {
      await Banner.create([
        {
          title: "SMART POWER. SMARTER FUTURE.",
          subtitle: "Schneider Electric Authorized Distributor",
          image: "/images/banner/banner_1.png",
          position: "hero",
          order: 1,
          isActive: true
        },
        {
          title: "Authorized Distributor",
          subtitle: "Low Voltage Switchgears",
          image: "/images/banner/banner_25.png",
          position: "hero",
          order: 2,
          isActive: true
        }
      ]);
    }

    const filter = req.query.all === "true" ? {} : { isActive: true };
    if (req.query.position) filter.position = req.query.position;
    const data = await Banner.find(filter).sort({ order: 1, createdAt: -1 }).select("-__v");
    return res.status(200).json({ status: "success", data });
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    if (!req.body.title) return res.status(400).json({ status: "error", message: "title is required" });
    const item = await Banner.create(req.body);
    return res.status(201).json({ status: "success", data: item });
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    const item = await Banner.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).select("-__v");
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });
    return res.status(200).json({ status: "success", data: item });
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    const item = await Banner.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ status: "error", message: "Not found" });
    if (item.imagePublicId) await cloudinary.uploader.destroy(item.imagePublicId).catch(() => {});
    return res.status(200).json({ status: "success", message: "Deleted" });
  } catch (err) { next(err); }
};

module.exports = { getAll, create, update, remove };
