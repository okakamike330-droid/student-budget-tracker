function TransactionList({ transactions, setTransactions }) {

  // Edit Transaction
  const handleEdit = (index) => {
    const current = transactions[index];

    const newAmount = prompt(
      "Enter the new amount:",
      current.amount
    );

    if (newAmount === null || newAmount === "") {
      return;
    }

    const updatedTransactions = [...transactions];

    updatedTransactions[index] = {
      ...current,
      amount: Number(newAmount),
    };

    setTransactions(updatedTransactions);
  };

  // Delete Transaction
  const handleDelete = (indexToDelete) => {
    const updatedTransactions = transactions.filter(
      (_, index) => index !== indexToDelete
    );

    setTransactions(updatedTransactions);
  };

  return (
    <div className="transaction-list">
      <h2>Transaction History</h2>

      {transactions.length === 0 ? (
        <p>No transactions added yet.</p>
      ) : (
        <ul>
          {transactions.map((record, index) => (
            <li key={index}>
              <div className="transaction-item">

                <div>
                  <strong>{record.type}</strong>

                  {record.source && <> | {record.source}</>}

                  {record.category && <> | {record.category}</>}

                  {" "} - KES {record.amount}

                  <br />

                  <small>{record.date}</small>
                </div>

                <div className="action-buttons">

                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(index)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </button>

                </div>

              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TransactionList;