import { useState, useEffect } from 'react';
import PageLayout from './components/layout/PageLayout';

import Dashboard from './pages/Dashboard/Dashboard';
import Transactions from './pages/Transactions/Transactions';
import Insights from './pages/Insights/Insights';
import Toast from './components/shared/Toast';

function App() {
  const [currentView, setCurrentView] = useState(() => {
    return localStorage.getItem('finDash_view') || 'dashboard';
  });

  const [dashboardKey, setDashboardKey] = useState(Date.now());

  const handleViewChange = (view) => {
    if (view === 'dashboard') {
      setDashboardKey(Date.now()); 
    }
    setCurrentView(view);
  };

  useEffect(() => {
    localStorage.setItem('finDash_view', currentView);
  }, [currentView]);

  return (
    <PageLayout currentView={currentView} setCurrentView={handleViewChange}>
      
      {currentView === 'dashboard' && <Dashboard key={dashboardKey} />}
      {currentView === 'transactions' && <Transactions />}
      {currentView === 'insights' && <Insights />}

      {/* Render the Toast here so it sits on top of everything */}
      <Toast />

    </PageLayout>
  );
}

export default App;