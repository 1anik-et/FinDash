import { useState, useEffect } from 'react';
import { LayoutDashboard, ArrowRightLeft, Lightbulb, Menu, X } from 'lucide-react';

export default function Sidebar({ currentView, setCurrentView }) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [duration, setDuration] = useState(0);
  
  // 2. State to control if the mobile menu is open
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const playAnimation = (onCompleteCallback = null) => {
    setDuration(0);
    setProgress(0);
    setIsVisible(true);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setDuration(400);
        setProgress(25);

        setTimeout(() => {
          setDuration(4000); 
          setProgress(90);
        }, 400); 

        setTimeout(() => {
          setDuration(250); 
          setProgress(100);

          setTimeout(() => {
            if (onCompleteCallback) onCompleteCallback();
            setIsVisible(false);

            setTimeout(() => {
              setDuration(0);
              setProgress(0);
            }, 300);
          }, 250); 
        }, 800); 
      });
    });
  };

  useEffect(() => {
    playAnimation();
  }, []);

  const handleLogoClick = () => {
    setIsMobileOpen(false); // Close drawer if open
    playAnimation(() => setCurrentView('dashboard'));
  };

  const handleNavClick = (id) => {
    setIsMobileOpen(false); // Close drawer when a link is clicked
    setCurrentView(id);
  };

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ArrowRightLeft },
    { id: 'insights', label: 'Insights', icon: Lightbulb },
  ];

  return (
    <>
      <div 
        className={`fixed top-0 left-0 h-1 w-full bg-blue-500 z-[200] origin-left ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ 
          transform: `scaleX(${progress / 100})`, 
          transitionProperty: 'transform, opacity', 
          transitionDuration: `${duration}ms, 300ms`, 
          transitionTimingFunction: progress >= 90 ? 'cubic-bezier(0.4, 0, 0.2, 1)' : 'linear' 
        }}
      />

      <div className="md:hidden fixed top-0 left-0 w-full h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 z-40 flex items-center justify-between px-4">
        <div className="flex items-center gap-2 cursor-pointer" onClick={handleLogoClick}>
          <div className="w-8 h-8 bg-blue-500 rounded-lg"></div>
          <span className="text-xl font-bold text-gray-900 dark:text-white">FinDash</span>
        </div>
        <button 
          onClick={() => setIsMobileOpen(true)} 
          className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
        >
          <Menu size={24} />
        </button>
      </div>

      {isMobileOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside className={`w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col h-screen fixed top-0 left-0 z-50 transition-transform duration-300 ease-in-out ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full'
      } md:translate-x-0`}>
        
        <div className="flex items-center justify-between px-6 py-4 h-16">
          <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity" onClick={handleLogoClick}>
            <div className="w-8 h-8 bg-blue-500 rounded-lg"></div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">FinDash</span>
          </div>
          <button 
            className="md:hidden p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            onClick={() => setIsMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}