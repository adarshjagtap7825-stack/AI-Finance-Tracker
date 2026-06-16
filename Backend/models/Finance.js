const mongoose = require("mongoose");

const financeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
      unique: true,
    },

    income: {
      type: Number,
      default: 50000,
    },

    budget: {
      type: Number,
      default: 40000,
    },

    savingsGoal: {
      type: Number,
      default: 20000,
    },

    currency: {
      type: String,
      default: "₹",
    },
  },
  {
    timestamps: true,
  }
);

const Finance = mongoose.model("Finance", financeSchema);

module.exports = Finance;