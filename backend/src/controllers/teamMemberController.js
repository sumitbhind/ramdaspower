const TeamMember = require("../models/TeamMember");
const cloudinary  = require("../config/cloudinary");

// GET /api/team-members?all=true  (public: active only; protected: all)
const getAll = async (req, res, next) => {
  try {
    const filter = req.query.all === "true" ? {} : { isActive: true };
    const members = await TeamMember.find(filter).sort({ order: 1, createdAt: 1 });
    return res.status(200).json({ status: "success", data: members });
  } catch (err) {
    next(err);
  }
};

// POST /api/team-members
const create = async (req, res, next) => {
  try {
    const member = await TeamMember.create(req.body);
    return res.status(201).json({ status: "success", data: member });
  } catch (err) {
    next(err);
  }
};

// PUT /api/team-members/:id
const update = async (req, res, next) => {
  try {
    const member = await TeamMember.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    });
    if (!member) return res.status(404).json({ status: "error", message: "Team member not found" });
    return res.status(200).json({ status: "success", data: member });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/team-members/:id/toggle
const toggle = async (req, res, next) => {
  try {
    const member = await TeamMember.findById(req.params.id);
    if (!member) return res.status(404).json({ status: "error", message: "Team member not found" });
    member.isActive = !member.isActive;
    await member.save();
    return res.status(200).json({ status: "success", data: member });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/team-members/:id
const remove = async (req, res, next) => {
  try {
    const member = await TeamMember.findByIdAndDelete(req.params.id);
    if (!member) return res.status(404).json({ status: "error", message: "Team member not found" });

    if (member.photoPublicId) {
      try { await cloudinary.uploader.destroy(member.photoPublicId); } catch (_) {}
    }

    return res.status(200).json({ status: "success", message: "Team member deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, create, update, toggle, remove };
