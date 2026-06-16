const express = require("express");

const {
  getExpenses,
  addExpense,
  deleteExpense,
  getFinance,
  updateFinance,
} = require("../controllers/financeController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Expense routes - protected
router.get("/expenses", protect, getExpenses);
router.post("/expenses", protect, addExpense);
router.delete("/expenses/:id", protect, deleteExpense);

// Finance settings routes - protected
router.get("/finance", protect, getFinance);
router.put("/finance", protect, updateFinance);

module.exports = router;
