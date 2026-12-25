const mongoose = require("mongoose");

const foundItemSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    category: {
        type: String,
        required: true
    },
    itemName: {
        type: String,
        required: true
    },
    brand: {
        type: String,
        default: "Not specified"
    },
    color: {
        type: String,
        default: "Not specified"
    },
    location: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ["found", "matched", "claimed"],
        default: "found"
    }
}, { timestamps: true });

module.exports = mongoose.model("FoundItem", foundItemSchema);