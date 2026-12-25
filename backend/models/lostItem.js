
const mongoose = require("mongoose");

const lostItemSchema = new mongoose.Schema(
  {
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
      enum: ["lost", "matched", "recovered"],
      default: "lost"
    }
  },
  { timestamps: true }
);

const LostItem = mongoose.model("LostItem", lostItemSchema);

module.exports = LostItem;
