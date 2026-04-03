import { useState, useEffect } from 'react';
import { LayoutDashboard, ArrowRightLeft, Lightbulb } from 'lucide-react';

export default function Sidebar({ currentView, setCurrentView }) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [duration, setDuration] = useState(0);

  const playAnimation = (onCompleteCallback = null) => {
    // Instantly reset everything
    setDuration(0);
    setProgress(0);
    setIsVisible(true);

    // THE FIX: Double rAF guarantees the browser paints the 0% state before moving
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        // Phase 1: Fast initial burst to 25%
        setDuration(400);
        setProgress(25);

        // Phase 2: The continuous slow crawl to 90%
        setTimeout(() => {
          setDuration(4000); 
          setProgress(90);
        }, 400); 

        // Phase 3: The lightning-fast snap to 100%
        setTimeout(() => {
          setDuration(250); 
          setProgress(100);

          // Phase 4: Clean up and execute the page change
          setTimeout(() => {
            if (onCompleteCallback) onCompleteCallback();
            setIsVisible(false);

            setTimeout(() => {
              setDuration(0);
              setProgress(0);
            }, 300);
          }, 250); 
        }, 800); // Triggers the end snap slightly early to feel organic
      });
    });
  };

  // Play animation on refresh
  useEffect(() => {
    playAnimation();
  }, []);

  const handleLogoClick = () => {
    playAnimation(() => setCurrentView('dashboard'));
  };

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ArrowRightLeft },
    { id: 'insights', label: 'Insights', icon: Lightbulb },
  ];

  return (
    <>
      <div 
        // THE FIX: Removed 'transition-all' and 'ease-out' from classes. We control them in JS now.
        className={`fixed top-0 left-0 h-1 w-full bg-blue-500 z-[100] origin-left ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ 
          transform: `scaleX(${progress / 100})`, 
          // THE FIX: Only animate exactly what we need, avoiding CPU layout recalculations
          transitionProperty: 'transform, opacity', 
          transitionDuration: `${duration}ms, 300ms`, 
          // THE FIX: Use linear for the crawl, and an organic curve for the finish snap
          transitionTimingFunction: progress >= 90 ? 'cubic-bezier(0.4, 0, 0.2, 1)' : 'linear' 
        }}
      />

      <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 hidden md:flex flex-col h-screen fixed transition-colors duration-200">
        
        <div 
          className="flex items-center gap-2 px-6 py-4 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={handleLogoClick}
        >
          <div className="w-8 h-8 bg-blue-500 rounded-lg"></div>
          <span className="text-xl font-bold text-gray-900 dark:text-white">FinDash</span>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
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