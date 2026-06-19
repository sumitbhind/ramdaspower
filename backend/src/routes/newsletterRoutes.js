const express = require("express");
const router  = express.Router();
const { protect } = require("../middlewares/auth");
const {
  getSubscribers, subscribe, toggleSubscriber, deleteSubscriber,
  getCampaigns, getCampaign, createCampaign, updateCampaign, deleteCampaign, sendCampaign,
} = require("../controllers/newsletterController");

// Public — website frontend se subscription
router.post("/subscribe", subscribe);

// Protected — admin only
router.get("/subscribers",             protect, getSubscribers);
router.patch("/subscribers/:id/toggle", protect, toggleSubscriber);
router.delete("/subscribers/:id",      protect, deleteSubscriber);

router.get("/campaigns",        protect, getCampaigns);
router.get("/campaigns/:id",    protect, getCampaign);
router.post("/campaigns",       protect, createCampaign);
router.put("/campaigns/:id",    protect, updateCampaign);
router.delete("/campaigns/:id", protect, deleteCampaign);
router.post("/campaigns/:id/send", protect, sendCampaign);

module.exports = router;
