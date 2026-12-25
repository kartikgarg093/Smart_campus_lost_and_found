const FoundItem = require("../models/foundItem");

// Register a found item
exports.createFoundItem = async (req, res) => {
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
                message: "Category, item name, location and date are required"
            });
        }

        const foundItem = await FoundItem.create({
            userId: req.user.id,
            category,
            itemName,
            brand,
            color,
            location,
            date
        });

        res.status(201).json({
            message: "Found item registered successfully",
            foundItem
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get all found items
exports.getFoundItems = async (req, res) => {
    try {
        const items = await FoundItem.find();

        res.status(200).json({
            message: "All found items",
            items
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};