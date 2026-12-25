
const LostItem = require("../models/lostItem");

// Report lost item
exports.createLostItem = async (req, res) => {
  try {
    const {
      category,
      itemName,
      brand,
      color,
      location,
      date
    } = req.body;

    if (!category || !itemName || !location || !date) {
      return res.status(400).json({
        message: "Please fill all required fields"
      });
    }

    const lostItem = await LostItem.create({
      userId: req.user.id,
      category,
      itemName,
      brand,
      color,
      location,
      date
    });

    return res.status(201).json({
      message: "Lost item reported successfully!",
      lostItem
    });

  } catch (error) {
    console.error("Lost item error:", error);

    return res.status(500).json({
      message: error.message
    });
  }
};

// Get logged-in student's lost items
exports.getMyLostItems = async (req, res) => {
  try {
    const items = await LostItem.find({
      userId: req.user.id
    });

    return res.status(200).json({
      message: "Your lost items",
      items
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};
