import { useEffect, useState } from "react";
import axios from "axios";
import TransactionForm from "./TransactionForm";
import TransactionList from "./TransactionList";
import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
Chart.register(ArcElement, Tooltip, Legend);

function Dashboard() {
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    const token = localStorage.getItem("token");
    const { data } = await axios.get("http://localhost:5000/api/transactions", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTransactions(data);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const expenses = transactions.filter(t => t.type === "Expense");
  const data = {
    labels: expenses.map(e => e.category),
    datasets: [{
      data: expenses.map(e => e.amount),
      backgroundColor: ["#4f46e5", "#f59e0b", "#ef4444", "#10b981", "#3b82f6"],
    }],
  };

  const totalIncome = transactions.filter(t => t.type === "Income")
    .reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = expenses.reduce((acc, t) => acc + t.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    <div className="p-6">
      <h2 className="text-3xl font-semibold mb-6 text-gray-800">Dashboard</h2>
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-green-100 p-4 rounded-lg shadow">
          <p className="text-sm text-gray-600">Total Income</p>
          <h3 className="text-2xl font-bold text-green-700">₹{totalIncome}</h3>
        </div>
        <div className="bg-red-100 p-4 rounded-lg shadow">
          <p className="text-sm text-gray-600">Total Expense</p>
          <h3 className="text-2xl font-bold text-red-700">₹{totalExpense}</h3>
        </div>
        <div className="bg-blue-100 p-4 rounded-lg shadow">
          <p className="text-sm text-gray-600">Balance</p>
          <h3 className="text-2xl font-bold text-blue-700">₹{balance}</h3>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <TransactionForm onAdd={fetchTransactions} />
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold text-lg mb-4">Expenses by Category</h3>
          <Pie data={data} />
        </div>
      </div>

      <TransactionList transactions={transactions} />
    </div>
  );
}

export default Dashboard;
