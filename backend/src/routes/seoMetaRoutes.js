const express = require("express");
const router  = express.Router();
const { protect } = require("../middlewares/auth");
const { getAll, upsert, create, remove } = require("../controllers/seoMetaController");

router.get("/",                   protect, getAll);
router.post("/",                  protect, create);
router.put("/:pageKey",           protect, upsert);
router.delete("/:pageKey",        protect, remove);

module.exports = router;
