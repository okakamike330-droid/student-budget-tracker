import { useState, useEffect } from "react";
import Statistics from "../components/Statistics";
import ExportButton from "../components/ExportButton";
import Navbar from "../components/Navbar";
import SummaryCard from "../components/SummaryCard";
import IncomeForm from "../components/IncomeForm";
import ExpenseForm from "../components/ExpenseForm";
import TransactionList from "../components/TransactionList";
import ExpenseChart from "../components/ExpenseChart";

function Dashboard() {
  // Store all transactions
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");
    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

  // Search and Filter
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // Save transactions to Local Storage
  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  // Filter transactions
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      (transaction.source &&
        transaction.source
          .toLowerCase()
          .includes(search.toLowerCase())) ||
      (transaction.category &&
        transaction.category
          .toLowerCase()
          .includes(search.toLowerCase()));

    const matchesFilter =
      filter === "All" || transaction.type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="container">
      <Navbar />

      <SummaryCard transactions={transactions} />

      <IncomeForm
        transactions={transactions}
        setTransactions={setTransactions}
      />

      <ExpenseForm
        transactions={transactions}
        setTransactions={setTransactions}
      />

      <ExpenseChart transactions={transactions} />

      {/* Search and Filter */}
      <div className="search-filter">
        <input
          type="text"
          placeholder="Search transactions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>
      </div>

      {/* Clear Button */}
      <div className="button-group">

  <ExportButton
    transactions={transactions}
  />

  <button
    className="clear-btn"
    onClick={() => setTransactions([])}
  >
    Clear All Transactions
  </button>

</div>

      <TransactionList
        transactions={filteredTransactions}
        setTransactions={setTransactions}
      />
    </div>
  );
}

export default Dashboard;