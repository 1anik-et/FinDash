import Card from '../../components/shared/Card';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export default function SummaryCards({ totals }) {
  const cards = [
    {
      title: 'Total Balance',
      amount: totals.balance,
      icon: Wallet,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30'
    },
    {
      title: 'Total Income',
      amount: totals.income,
      icon: TrendingUp,
      color: 'text-emerald-600 dark:text-emerald-400',
      bgColor: 'bg-emerald-100 dark:bg-emerald-900/30'
    },
    {
      title: 'Total Expenses',
      amount: totals.expense,
      icon: TrendingDown,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-100 dark:bg-red-900/30'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <Card key={index} className="flex items-center p-6 transition-transform hover:scale-[1.02] duration-200">
            <div className={`p-4 rounded-xl ${card.bgColor} mr-4`}>
              <Icon size={24} className={card.color} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {card.title}
              </p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {formatCurrency(card.amount)}
              </h3>
            </div>
          </Card>
        );
      })}
    </div>
  );
}