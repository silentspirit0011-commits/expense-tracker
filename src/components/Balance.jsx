function Balance({ transactions }) {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const balance = income - expense;

  return (
    <>
      <div className="balance">Balance: ₹{balance}</div>
      <div className="income-expense">
        <div className="income">Income: ₹{income}</div>
        <div className="expense">Expense: ₹{expense}</div>
      </div>
    </>
  );
}
export default Balance;