const CMSPage = require("../models/CMSPage");

// GET /api/cms/:section  — public
const getCMSPage = async (req, res, next) => {
  try {
    const section = req.params.section.toLowerCase();
    let page = await CMSPage.findOne({ section }).select("-__v");
    if (!page) page = await CMSPage.create({ section, data: {} });
    return res.status(200).json({ status: "success", data: page.data });
  } catch (error) {
    next(error);
  }
};

// PUT /api/cms/:section  — protected
const updateCMSPage = async (req, res, next) => {
  try {
    const section = req.params.section.toLowerCase();
    const page = await CMSPage.findOneAndUpdate(
      { section },
      { $set: { data: req.body } },
      { new: true, upsert: true }
    ).select("-__v");
    return res.status(200).json({ status: "success", data: page.data });
  } catch (error) {
    next(error);
  }
};

module.exports = { getCMSPage, updateCMSPage };
