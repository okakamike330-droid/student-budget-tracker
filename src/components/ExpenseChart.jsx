import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import Statistics from "./Statistics";

function ExpenseChart({ transactions }) {
  const expenseData = transactions
    .filter((item) => item.type === "Expense")
    .reduce((result, item) => {
      const existing = result.find(
        (expense) => expense.category === item.category
      );

      if (existing) {
        existing.amount += item.amount;
      } else {
        result.push({
          category: item.category,
          amount: item.amount,
        });
      }

      return result;
    }, []);

  const COLORS = [
    "#FF6384",
    "#36A2EB",
    "#FFCE56",
    "#4BC0C0",
    "#9966FF",
    "#FF9F40",
    "#2ECC71",
    "#8E44AD",
  ];

  return (
    <div className="expense-chart">
      <h2>Expense Breakdown</h2>

      <PieChart width={400} height={400}>
        <Pie
          data={expenseData}
          cx="50%"
          cy="50%"
          dataKey="amount"
          nameKey="category"
          outerRadius={120}
          label
        >
          {expenseData.map((entry, index) => (
            <Cell
              key={index}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
      <Statistics transactions={transactions} />
    </div>
  );
}

export default ExpenseChart;