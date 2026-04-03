import { SearchX } from 'lucide-react';

export default function EmptyState({ 
  message = "No data found", 
  subtext = "Try adjusting your filters or search terms." 
}) {
  return (
    <div className="flex flex-col items-center justify-center p-10 text-center bg-white dark:bg-gray-800 rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-700 transition-colors duration-200">
      <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-full mb-4">
        <SearchX className="w-8 h-8 text-gray-400 dark:text-gray-500" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
        {message}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">
        {subtext}
      </p>
    </div>
  );
}