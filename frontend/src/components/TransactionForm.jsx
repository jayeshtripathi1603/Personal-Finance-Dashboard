import { useState } from "react";
import axios from "axios";

function TransactionForm({ onAdd }) {
  const [form, setForm] = useState({ type: "Expense", category: "", amount: "", description: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    await axios.post("http://localhost:5000/api/transactions", form, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setForm({ type: "Expense", category: "", amount: "", description: "" });
    onAdd();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow">
      <h3 className="font-semibold mb-4 text-lg">Add Transaction</h3>
      <select
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
        className="border p-2 rounded w-full mb-3"
      >
        <option value="Income">Income</option>
        <option value="Expense">Expense</option>
      </select>
      <input
        type="text"
        placeholder="Category"
        className="border p-2 rounded w-full mb-3"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      />
      <input
        type="number"
        placeholder="Amount"
        className="border p-2 rounded w-full mb-3"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />
      <input
        type="text"
        placeholder="Description"
        className="border p-2 rounded w-full mb-3"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <button className="w-full bg-primary text-white py-2 rounded hover:bg-indigo-700">
        Add Transaction
      </button>
    </form>
  );
}

export default TransactionForm;
