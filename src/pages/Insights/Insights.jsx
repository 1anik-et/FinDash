import { useMemo, useState, useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import Card from '../../components/shared/Card';
import EmptyState from '../../components/shared/EmptyState';
import { formatCurrency } from '../../utils/formatters';
import { TrendingDown, AlertCircle, Target, CalendarDays, Calculator } from 'lucide-react';

import { getColorForCategory } from '../../utils/categoryColors'; 

export default function Insights() {
  const { transactions } = useAppContext();

  const insights = useMemo(() => {
    if (!transactions || transactions.length === 0) return null;

    const expenses = transactions.filter(tx => tx.type === 'expense');
    const income = transactions.filter(tx => tx.type === 'income');

    // 1. Highest Spending Category
    const categoryTotals = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount);
      return acc;
    }, {});
    
    let topCategory = { name: 'N/A', amount: 0 };
    for (const [name, amount] of Object.entries(categoryTotals)) {
      if (amount > topCategory.amount) topCategory = { name, amount };
    }

    // 2. Largest Single Expense
    let largestExpense = { description: 'N/A', amount: 0, category: 'General' }; 
    if (expenses.length > 0) {
      largestExpense = expenses.reduce((max, tx) => Number(tx.amount) > Number(max.amount) ? tx : max);
    }

    // 3. Savings Rate
    const totalIncome = income.reduce((sum, tx) => sum + Number(tx.amount), 0);
    const totalExpense = expenses.reduce((sum, tx) => sum + Number(tx.amount), 0);
    let savingsRate = 0;
    if (totalIncome > 0) savingsRate = (((totalIncome - totalExpense) / totalIncome) * 100).toFixed(1);

    // 4. Monthly Comparison Logic
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    let thisMonthExpenses = 0;
    let lastMonthExpenses = 0;
    expenses.forEach(tx => {
      const txDate = new Date(tx.date);
      if (txDate.getFullYear() === currentYear) {
        if (txDate.getMonth() === currentMonth) thisMonthExpenses += Number(tx.amount);
        if (txDate.getMonth() === currentMonth - 1) lastMonthExpenses += Number(tx.amount);
      }
    });
    const monthDifference = thisMonthExpenses - lastMonthExpenses;
    const isSpendingUp = monthDifference > 0;

    // 5. Useful Observation (Average Transaction Size)
    const avgExpense = expenses.length > 0 ? (totalExpense / expenses.length) : 0;

    return { 
      topCategory, largestExpense, totalIncome, totalExpense, savingsRate, 
      thisMonthExpenses, lastMonthExpenses, monthDifference, isSpendingUp,
      avgExpense
    };
  }, [transactions]);

  const [colors, setColors] = useState({ topCategoryColor: '', largestExpenseColor: '' });

  useEffect(() => {
    if (insights) {
      setColors({
        topCategoryColor: getColorForCategory(insights.topCategory.name),
        largestExpenseColor: getColorForCategory(insights.largestExpense.category || 'General')
      });
    }
  }, [insights]);

  if (!insights) {
    return (
      <div className="animate-in fade-in duration-500">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Financial Insights</h1>
        <EmptyState message="Not enough data" subtext="Add more transactions to generate insights." />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white transition-colors">Financial Insights</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1 transition-colors">Smart observations based on your spending habits.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Insight 1: Highest Spending Category*/}
        <Card 
          className="flex items-start gap-4 transition-colors duration-200"
          style={{ backgroundColor: colors.topCategoryColor }} 
        >
          <div className="p-3 rounded-xl bg-white/70 dark:bg-black/40 text-orange-600 shrink-0">
            <TrendingDown size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1 truncate">Top Spending Category</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Your highest expense category is <span className="font-semibold text-gray-900 dark:text-white">{insights.topCategory.name}</span>.
            </p>
            <p className="text-2xl font-bold text-gray-950 dark:text-white truncate">
              {formatCurrency(insights.topCategory.amount)}
            </p>
          </div>
        </Card>

        {/* Insight 2: Monthly Comparison */}
        <Card className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 shrink-0">
            <CalendarDays size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1 truncate">Monthly Comparison</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Compared to last month, your spending is {insights.isSpendingUp ? 'up' : 'down'}.
            </p>
            <div className="flex items-end gap-2 flex-wrap">
              <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                {formatCurrency(Math.abs(insights.monthDifference))}
              </p>
              <span className="text-sm text-gray-500 mb-1">{insights.isSpendingUp ? 'more' : 'less'} than last month</span>
            </div>
          </div>
        </Card>

        {/* Insight 3: Useful Observation - Avg Expense */}
        <Card className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 shrink-0">
            <Calculator size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1 truncate">Spending Habits</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Your average transaction size across all expenses is:
            </p>
            <p className="text-2xl font-bold text-teal-600 dark:text-teal-400 truncate">
              {formatCurrency(insights.avgExpense)}
            </p>
          </div>
        </Card>

        {/* Insight 4: Largest Single Transaction*/}
        <Card 
          className="flex items-start gap-4 transition-colors duration-200"
          style={{ backgroundColor: colors.largestExpenseColor }} 
        >
          <div className="p-3 rounded-xl bg-white/70 dark:bg-black/40 text-purple-600 shrink-0">
            <AlertCircle size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1 truncate">Largest Single Expense</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Your biggest single purchase was <span className="font-semibold text-gray-900 dark:text-white">{insights.largestExpense.description}</span>.
            </p>
            <p className="text-2xl font-bold text-gray-950 dark:text-white truncate">
              {formatCurrency(insights.largestExpense.amount)}
            </p>
          </div>
        </Card>

        {/* Insight 5: Savings Rate / Financial Health Summary */}
        <Card className="flex items-start gap-4 lg:col-span-2">
          <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 shrink-0">
            <Target size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1 truncate">Financial Health Summary</h3>
            {insights.totalIncome > insights.totalExpense ? (
              <div className="mt-2">
                <p className="text-gray-600 dark:text-gray-400">
                  Great job! You are spending less than you earn. Your current savings rate is:
                </p>
                <div className="flex items-end gap-3 mt-2 flex-wrap">
                  <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{insights.savingsRate}%</span>
                  <span className="text-sm text-gray-500 mb-1">of total income saved</span>
                </div>
              </div>
            ) : (
              <div className="mt-2">
                <p className="text-gray-600 dark:text-gray-400">
                  Careful! You have spent more than your recorded income this period. 
                  Consider reviewing your <span className="font-semibold">{insights.topCategory.name}</span> expenses to balance your budget.
                </p>
              </div>
            )}
          </div>
        </Card>

      </div>
    </div>
  );
}