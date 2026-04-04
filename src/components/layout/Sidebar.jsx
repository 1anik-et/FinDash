import { useState, useEffect } from 'react';
import { LayoutDashboard, ArrowRightLeft, Lightbulb, Menu, X, Sun, Moon, Shield, Eye, ChevronDown, Check } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export default function Sidebar({ currentView, setCurrentView }) {
  const context = useAppContext();
  
  
  const activeRole = context.role || context.userRole || 'viewer';
  const isAdmin = activeRole.toLowerCase() === 'admin';
  
  const { theme, toggleTheme } = context;

  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [duration, setDuration] = useState(0);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  
  const forceAdminMode = () => {
    if (!isAdmin) {
      if (context.setRole) context.setRole('admin');
      else if (context.setUserRole) context.setUserRole('admin');
      else if (context.toggleRole) context.toggleRole();
    }
    setIsRoleDropdownOpen(false);
  };

  const forceViewerMode = () => {
    if (isAdmin) {
      if (context.setRole) context.setRole('viewer');
      else if (context.setUserRole) context.setUserRole('viewer');
      else if (context.toggleRole) context.toggleRole();
    }
    setIsRoleDropdownOpen(false);
  };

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
    setIsMobileOpen(false);
    setIsRoleDropdownOpen(false);
    playAnimation(() => setCurrentView('dashboard'));
  };

  const handleNavClick = (id) => {
    setIsMobileOpen(false);
    setIsRoleDropdownOpen(false);
    playAnimation(() => setCurrentView(id));
  };

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ArrowRightLeft },
    { id: 'insights', label: 'Insights', icon: Lightbulb },
  ];

  return (
    <>
      {/* THE PROGRESS BAR */}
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

      {/* --- TOP HEADER --- */}
      <div className="md:hidden fixed top-0 left-0 w-full h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 z-40 flex items-center justify-between px-3 sm:px-4">
        {/* Left: Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={handleLogoClick}>
          <div className="w-8 h-8 bg-blue-500 rounded-lg shrink-0"></div>
          <span className="text-xl font-bold text-gray-900 dark:text-white truncate">FinDash</span>
        </div>
        
        {/* Right: Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          
          {/* --- ROLE DROPDOWN --- */}
          <div className="relative">
            <button 
              onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-colors ${
                isAdmin 
                  ? 'text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-400 dark:bg-emerald-900/30 dark:border-emerald-800/50' 
                  : 'text-purple-700 bg-purple-50 border-purple-200 dark:text-purple-400 dark:bg-purple-900/30 dark:border-purple-800/50'
              }`}
            >
              {isAdmin ? <Shield size={16} /> : <Eye size={16} />}
              <span className="text-xs sm:text-sm font-semibold">
                {isAdmin ? 'Admin' : 'Viewer'}
              </span>
              <ChevronDown size={14} className={`transition-transform ${isRoleDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* The Dropdown Menu */}
            {isRoleDropdownOpen && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setIsRoleDropdownOpen(false)} 
                />
                
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 z-50 overflow-hidden">
                  <div className="px-3 py-2 border-b border-gray-100 dark:border-gray-700/50 bg-gray-50/50 dark:bg-gray-800/50">
                    <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Select Access Level</p>
                  </div>
                  
                  {/* Viewer Option */}
                  <button
                    onClick={forceViewerMode}
                    className="w-full flex items-center justify-between px-4 py-3 text-sm hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 text-purple-600 dark:text-purple-400">
                      <Eye size={18} />
                      <span className="font-medium">Viewer View</span>
                    </div>
                    {!isAdmin && <Check size={18} className="text-purple-600 dark:text-purple-400" />}
                  </button>

                  {/* Admin Option */}
                  <button
                    onClick={forceAdminMode}
                    className="w-full flex items-center justify-between px-4 py-3 text-sm hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400">
                      <Shield size={18} />
                      <span className="font-medium">Admin View</span>
                    </div>
                    {isAdmin && <Check size={18} className="text-emerald-600 dark:text-emerald-400" />}
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Theme Toggle */}
          <button 
            onClick={() => {
              if (toggleTheme) toggleTheme();
              setIsRoleDropdownOpen(false);
            }}
            className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Hamburger Menu */}
          <button 
            onClick={() => {
              setIsMobileOpen(true);
              setIsRoleDropdownOpen(false);
            }} 
            className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors ml-0.5"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* --- MOBILE BACKDROP --- */}
      {isMobileOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-sm transition-opacity"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* --- THE SIDEBAR --- */}
      <aside className={`w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col h-screen fixed top-0 left-0 z-50 transfrom transition-transform duration-600 ease-in-out will-change-transform ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full'
      } md:translate-x-0`}>
        
        <div className="flex items-center justify-between px-6 py-4 h-16 shrink-0">
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={handleLogoClick}
          >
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
        
        <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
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