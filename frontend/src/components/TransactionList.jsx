function TransactionList({ transactions }) {
  return (
    <div className="bg-white p-4 mt-6 rounded-lg shadow">
      <h3 className="font-semibold text-lg mb-4">Recent Transactions</h3>
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b text-gray-600">
            <th className="p-2 text-left">Type</th>
            <th className="p-2 text-left">Category</th>
            <th className="p-2 text-left">Amount</th>
            <th className="p-2 text-left">Description</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t._id} className="border-b hover:bg-gray-50">
              <td className={`p-2 font-semibold ${t.type === "Income" ? "text-green-600" : "text-red-600"}`}>{t.type}</td>
              <td className="p-2">{t.category}</td>
              <td className="p-2">₹{t.amount}</td>
              <td className="p-2">{t.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionList;
