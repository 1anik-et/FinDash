import Sidebar from './Sidebar';
import Header from './Header';

export default function PageLayout({ children, currentView, setCurrentView }) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col md:flex-row transition-colors duration-200">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      
      {/* The main content area shifts to the right on desktop to accommodate the fixed sidebar */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}