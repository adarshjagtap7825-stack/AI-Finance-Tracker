const Expense = require("../models/Expense");
const Finance = require("../models/Finance");

// =======================
// EXPENSE CONTROLLERS
// =======================

// GET logged-in user's expenses
const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({
      user: req.user._id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get expenses",
      error: error.message,
    });
  }
};

// ADD expense for logged-in user
const addExpense = async (req, res) => {
  try {
    const { title, amount, category } = req.body;

    if (!title || !amount || !category) {
      return res.status(400).json({
        message: "Please provide title, amount and category",
      });
    }

    const expense = await Expense.create({
      user: req.user._id,
      title,
      amount,
      category,
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({
      message: "Failed to add expense",
      error: error.message,
    });
  }
};

// DELETE logged-in user's expense
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!expense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    await expense.deleteOne();

    res.status(200).json({
      message: "Expense deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete expense",
      error: error.message,
    });
  }
};

// =======================
// FINANCE SETTINGS
// =======================

// GET logged-in user's finance settings
const getFinance = async (req, res) => {
  try {
    let finance = await Finance.findOne({
      user: req.user._id,
    });

    if (!finance) {
      finance = await Finance.create({
        user: req.user._id,
        income: 50000,
        budget: 40000,
        savingsGoal: 20000,
        currency: "₹",
      });
    }

    res.status(200).json(finance);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get finance settings",
      error: error.message,
    });
  }
};

// UPDATE logged-in user's finance settings
const updateFinance = async (req, res) => {
  try {
    const { income, budget, savingsGoal, currency } = req.body;

    let finance = await Finance.findOne({
      user: req.user._id,
    });

    if (!finance) {
      finance = await Finance.create({
        user: req.user._id,
        income: income ?? 50000,
        budget: budget ?? 40000,
        savingsGoal: savingsGoal ?? 20000,
        currency: currency ?? "₹",
      });
    } else {
      if (income !== undefined) finance.income = income;
      if (budget !== undefined) finance.budget = budget;
      if (savingsGoal !== undefined) finance.savingsGoal = savingsGoal;
      if (currency !== undefined) finance.currency = currency;

      await finance.save();
    }

    res.status(200).json(finance);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update finance settings",
      error: error.message,
    });
  }
};

module.exports = {
  getExpenses,
  addExpense,
  deleteExpense,
  getFinance,
  updateFinance,
};