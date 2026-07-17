function SummaryCard({ transactions }) {
  const totalIncome = transactions
    .filter((record) => record.type === "Income")
    .reduce((total, record) => total + record.amount, 0);

  const totalExpenses = transactions
    .filter((record) => record.type === "Expense")
    .reduce((total, record) => total + record.amount, 0);

  const remainingBalance = totalIncome - totalExpenses;

  return (
    <div className="summary-card">

      <div className="summary-box income-box">
        <h3>💵 Total Income</h3>
        <p>KES {totalIncome}</p>
      </div>

      <div className="summary-box expense-box">
        <h3>🧾 Total Expenses</h3>
        <p>KES {totalExpenses}</p>
      </div>

      <div className="summary-box balance-box">
        <h3>💰 Remaining Balance</h3>
        <p>KES {remainingBalance}</p>
      </div>

    </div>
  );
}

export default SummaryCard;