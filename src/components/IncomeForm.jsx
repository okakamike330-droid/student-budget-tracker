import { useState } from "react";

function IncomeForm({ transactions, setTransactions }) {
  const [incomeSource, setIncomeSource] = useState("");
  const [incomeAmount, setIncomeAmount] = useState("");

  const handleSaveIncome = () => {
    if (incomeSource === "" || incomeAmount === "") {
      alert("Please fill in all fields.");
      return;
    }

    const newIncome = {
  type: "Income",
  source: incomeSource,
  amount: Number(incomeAmount),
  date: new Date().toLocaleDateString(),
};

    setTransactions([...transactions, newIncome]);

    setIncomeSource("");
    setIncomeAmount("");
  };

  return (
    <div className="income-form">
      <h2>Add Income</h2>

      <input
        type="text"
        placeholder="Income Source"
        value={incomeSource}
        onChange={(event) => setIncomeSource(event.target.value)}
      />

      <input
        type="number"
        placeholder="Amount (KES)"
        value={incomeAmount}
        onChange={(event) => setIncomeAmount(event.target.value)}
      />

      <button onClick={handleSaveIncome}>
        Save Income
      </button>
    </div>
  );
}

export default IncomeForm;