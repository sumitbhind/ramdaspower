const express = require("express");
const router  = express.Router();
const { protect } = require("../middlewares/auth");
const { getAll, create, update, toggle, remove } = require("../controllers/teamMemberController");

router.get("/",             getAll);                  // public: active only; ?all=true for all
router.post("/",    protect, create);
router.put("/:id",  protect, update);
router.patch("/:id/toggle", protect, toggle);
router.delete("/:id", protect, remove);

module.exports = router;
