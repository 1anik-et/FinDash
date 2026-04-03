import { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { calculateTotals } from '../utils/calculations';

export default function useDashboard() {
  const { transactions } = useAppContext();

  // 1. Calculate Summary Totals (Income, Expense, Balance)
  const totals = useMemo(() => {
    return calculateTotals(transactions);
  }, [transactions]);

  // 2. Format Data for the Trend Chart (Cumulative Balance Over Time)
  const trendData = useMemo(() => {
    // Sort transactions chronologically first
    const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
    
    let runningBalance = 0;
    
    return sorted.map(tx => {
      const amount = Number(tx.amount);
      // Add income, subtract expenses
      runningBalance += tx.type === 'income' ? amount : -amount;
      
      return {
        // Format date to a short string like "Apr 1" for the X-Axis
        date: new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(new Date(tx.date)),
        amount: runningBalance
      };
    });
  }, [transactions]);

  // 3. Format Data for the Pie Chart (Expenses grouped by Category)
  const categoryData = useMemo(() => {
    const expenses = transactions.filter(tx => tx.type === 'expense');
    
    const grouped = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount);
      return acc;
    }, {});

    // Convert the object back into an array for Recharts
    return Object.entries(grouped).map(([name, value]) => ({
      name,
      value
    }));
  }, [transactions]);

  return {
    totals,
    trendData,
    categoryData,
  };
}