export const calculateTotals = (transactions) => {
  return transactions.reduce(
    (acc, curr) => {
      // Ensure amount is treated as a number
      const amount = Number(curr.amount);
      
      if (curr.type === 'income') {
        acc.income += amount;
        acc.balance += amount;
      } else if (curr.type === 'expense') {
        acc.expense += amount;
        acc.balance -= amount;
      }
      return acc;
    },
    { income: 0, expense: 0, balance: 0 }
  );
};