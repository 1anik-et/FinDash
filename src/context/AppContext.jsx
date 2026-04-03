import { createContext, useContext, useState, useEffect } from 'react';
import mockData from '../data/mockData.json';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    const savedData = localStorage.getItem('finDash_data');
    return savedData ? JSON.parse(savedData) : mockData;
  });
  
  const [userRole, setUserRole] = useState(() => localStorage.getItem('finDash_role') || 'viewer'); 
  const [theme, setTheme] = useState(() => localStorage.getItem('finDash_theme') || 'dark');

  // --- NEW: TOAST NOTIFICATION STATE ---
  const [toast, setToast] = useState({ isVisible: false, message: '', progress: 0 });

  const showToast = (message) => {
    // 1. Reset and slide the box in
    setToast({ isVisible: true, message, progress: 0 });

    // 2. Wait 300ms for the slide-in animation to finish, then start the 850ms green fill
    setTimeout(() => {
      setToast(prev => ({ ...prev, progress: 100 }));

      // 3. Exactly 850ms later (when the bar is full), slide the box away
      setTimeout(() => {
        setToast(prev => ({ ...prev, isVisible: false }));
        
        // 4. Silently reset the progress bar once it's off-screen
        setTimeout(() => {
          setToast(prev => ({ ...prev, progress: 0 }));
        }, 300);
      }, 850);
    }, 300); 
  };
  // ------------------------------------

  useEffect(() => {
    localStorage.setItem('finDash_data', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finDash_role', userRole);
  }, [userRole]);

  useEffect(() => {
    localStorage.setItem('finDash_theme', theme);
  }, [theme]);

  const toggleRole = () => setUserRole((prev) => (prev === 'viewer' ? 'admin' : 'viewer'));
  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  useEffect(() => {
    const root = document.documentElement; 
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // ADD showToast TO YOUR EXPORTS HERE:
  const value = { transactions, setTransactions, userRole, toggleRole, theme, toggleTheme, toast, showToast };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within an AppProvider');
  return context;
}