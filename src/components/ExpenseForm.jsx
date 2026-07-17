import { useState } from "react";

function ExpenseForm({ transactions, setTransactions }) {
  const [expenseCategory, setExpenseCategory] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");

  const handleSaveExpense = () => {
    if (expenseCategory === "" || expenseAmount === "") {
      alert("Please fill in all fields.");
      return;
    }

    const newExpense = {
  type: "Expense",
  category: expenseCategory,
  amount: Number(expenseAmount),
  date: new Date().toLocaleDateString(),
};

    setTransactions([...transactions, newExpense]);

    setExpenseCategory("");
    setExpenseAmount("");
  };

  return (
    <div className="expense-form">
      <h2>Add Expense</h2>

      <select
        value={expenseCategory}
        onChange={(event) => setExpenseCategory(event.target.value)}
      >
        <option value="">Select Category</option>
        <option>Food</option>
        <option>Transport</option>
        <option>Rent</option>
        <option>Shopping</option>
        <option>Internet</option>
        <option>Entertainment</option>
        <option>Books</option>
        <option>Other</option>
      </select>

      <input
        type="number"
        placeholder="Amount (KES)"
        value={expenseAmount}
        onChange={(event) => setExpenseAmount(event.target.value)}
      />

      <button onClick={handleSaveExpense}>
        Save Expense
      </button>
    </div>
  );
}

export default ExpenseForm;