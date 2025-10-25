import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { addTransaction, getTransactions } from "../controllers/transactionController.js";

const router = express.Router();

router.route("/").post(protect, addTransaction).get(protect, getTransactions);

export default router;
