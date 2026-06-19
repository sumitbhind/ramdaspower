const express    = require("express");
const router     = express.Router();
const { protect } = require("../middlewares/auth");
const {
  getPanelItems,
  createPanelItem,
  updatePanelItem,
  deletePanelItem,
} = require("../controllers/panelItemController");

router.get("/",      getPanelItems);
router.post("/",     protect, createPanelItem);
router.put("/:id",   protect, updatePanelItem);
router.delete("/:id", protect, deletePanelItem);

module.exports = router;
