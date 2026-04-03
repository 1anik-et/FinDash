import { Moon, Sun, Shield, User } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export default function Header() {
  const { theme, toggleTheme, userRole, toggleRole } = useAppContext();

  return (
    <header className="h-20 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-8 sticky top-0 z-10 transition-colors duration-200">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white hidden md:block">
        Financial Dashboard
      </h2>
      
      {/* Mobile spacer */}
      <div className="md:hidden"></div> 

      <div className="flex items-center gap-4">
        {/* Simulated RBAC Toggle */}
        <button 
          onClick={toggleRole}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        >
          {userRole === 'admin' ? <Shield size={18} className="text-purple-500" /> : <User size={18} className="text-gray-500" />}
          <span className="font-medium capitalize">{userRole} View</span>
        </button>

        {/* Dark Mode Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );
}