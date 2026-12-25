const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const foundItemController = require("../controllers/foundItemController");

router.post("/", authMiddleware, foundItemController.createFoundItem);

router.get("/", authMiddleware, foundItemController.getFoundItems);

module.exports = router;