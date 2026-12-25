
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const lostItemController = require("../controllers/lostItemController");

router.post(
  "/",
  authMiddleware,
  lostItemController.createLostItem
);

router.get(
  "/my-items",
  authMiddleware,
  lostItemController.getMyLostItems
);

module.exports = router;
