function ExportButton({ transactions }) {
  const exportCSV = () => {
    if (transactions.length === 0) {
      alert("No transactions to export.");
      return;
    }

    const headers = ["Type", "Source/Category", "Amount", "Date"];

    const rows = transactions.map((item) => [
      item.type,
      item.source || item.category,
      item.amount,
      item.date,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "StudentBudgetTransactions.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
  };

  return (
    <button className="export-btn" onClick={exportCSV}>
      📥 Export to CSV
    </button>
  );
}

export default ExportButton;