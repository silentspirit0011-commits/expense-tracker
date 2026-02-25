function TransactionList({ transactions, deleteTransaction }) {
  return (
    <div>
      {transactions.map(t => (
        <div
          key={t.id}
          className={`transaction ${t.type === "income" ? "income-border" : "expense-border"}`}
        >
          <span>{t.title} - ₹{t.amount}</span>
          <button onClick={() => deleteTransaction(t.id)}>X</button>
        </div>
      ))}
    </div>
  );
}

export default TransactionList;