import { useMemo } from 'react';
import { useAppContext } from '../../context/AppContext';
import Card from '../../components/shared/Card';
import { formatCurrency } from '../../utils/formatters';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { getColorForCategory } from '../../utils/categoryColors'; 

const CustomPieTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    const sliceColor = data.payload.fill; 

    return (
      <div 
        className="px-4 py-2 rounded-lg text-white font-medium shadow-xl backdrop-blur-sm"
        style={{ 
          backgroundColor: sliceColor, 
          border: '1px solid rgba(255, 255, 255, 0.2)' 
        }}
      >
        {data.name} : {formatCurrency(data.value)}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const { transactions, theme } = useAppContext();

  const { totalIncome, totalExpense, totalBalance } = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach(tx => {
      if (tx.type === 'income') income += Number(tx.amount);
      if (tx.type === 'expense') expense += Number(tx.amount);
    });
    return {
      totalIncome: income,
      totalExpense: expense,
      totalBalance: income - expense
    };
  }, [transactions]);

  const lineChartData = useMemo(() => {
    const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
    let runningBalance = 0;
    return sorted.map(tx => {
      runningBalance += tx.type === 'income' ? Number(tx.amount) : -Number(tx.amount);
      return {
        date: new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        balance: runningBalance
      };
    });
  }, [transactions]);

  const pieChartData = useMemo(() => {
    const expenses = transactions.filter(tx => tx.type === 'expense');
    const categoryTotals = expenses.reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + Number(tx.amount);
      return acc;
    }, {});
    
    return Object.entries(categoryTotals).map(([name, value]) => ({ 
      name, 
      value,
      fill: getColorForCategory(name) 
    }));
  }, [transactions]);

  const isNegative = totalBalance < 0;
  const balanceColorClass = isNegative 
    ? 'text-red-600 dark:text-red-400' 
    : 'text-emerald-600 dark:text-emerald-400';

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white transition-colors">Dashboard Overview</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1 transition-colors">Track your financial activity at a glance.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        
        {/* Balance Card */}
        <Card className="flex items-center gap-4">
          <div className={`p-3 rounded-xl shrink-0 ${
            isNegative 
              ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' 
              : 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
          }`}>
            <Wallet size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Total Balance</p>
            <h3 className={`text-2xl font-bold truncate ${balanceColorClass}`}>
              {isNegative ? '-' : '+'}
              {formatCurrency(Math.abs(totalBalance))}
            </h3>
          </div>
        </Card>

        {/* Income Card */}
        <Card className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 shrink-0">
            <TrendingUp size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Total Income</p>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white truncate">
              {formatCurrency(totalIncome)}
            </h3>
          </div>
        </Card>

        {/* Expense Card */}
        <Card className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 shrink-0">
            <TrendingDown size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Total Expenses</p>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white truncate">
              {formatCurrency(totalExpense)}
            </h3>
          </div>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Balance Trend</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Your cumulative balance over time</p>
          <div className="h-75 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="date" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#f3f4f6' }}
                  itemStyle={{ color: '#60a5fa' }}
                />
                <Line type="monotone" dataKey="balance" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', strokeWidth: 2 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Spending Breakdown</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Where your money is going</p>
          <div className="h-75 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={pieChartData} 
                  cx="50%" cy="45%" 
                  innerRadius={80} 
                  outerRadius={110} 
                  paddingAngle={5} 
                  dataKey="value"
                  
                  stroke={theme === 'dark' ? 'white' : '#171717'} 
                  strokeWidth={1.5}
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} /> 
                  ))}
                </Pie>
                <Tooltip content={<CustomPieTooltip />} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#6b7280' }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}