import Transaction from "../models/Transaction.js";

export const addTransaction = async (req, res) => {
  const { type, category, amount, description } = req.body;
  const transaction = await Transaction.create({ user: req.user._id, type, category, amount, description });
  res.json(transaction);
};

export const getTransactions = async (req, res) => {
  const transactions = await Transaction.find({ user: req.user._id }).sort({ date: -1 });
  res.json(transactions);
};
