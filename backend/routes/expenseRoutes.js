const express = require("express");
const Expense = require("../models/Expense");

const router = express.Router();

// @desc   Get all expenses
router.get("/", async (req, res) => {
  try {
    const expenses = await Expense.find();
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @desc   Add new expense
router.post("/", async (req, res) => {
  const { title, amount, category } = req.body;

  try {
    const newExpense = new Expense({ title, amount, category });
    const savedExpense = await newExpense.save();
    res.status(201).json(savedExpense);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
