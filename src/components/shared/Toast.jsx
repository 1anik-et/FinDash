import { useAppContext } from '../../context/AppContext';
import { CheckCircle2 } from 'lucide-react';

export default function Toast() {
  const { toast } = useAppContext();

  return (
    <div
      // THE FIXES:
      // 1. top-20 (shifts it up)
      // 2. right-0 (touches the right edge)
      // 3. rounded-l-lg (rounds only the left side so it sits flush against the right edge)
      // 4. translate-x-full (slides it exactly from off-screen)
      className={`fixed top-17 right-0 z-[200] overflow-hidden rounded-l-lg shadow-xl font-medium text-white transition-all duration-300 ease-out transform ${
        toast.isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      } bg-blue-600 dark:bg-blue-900/90 backdrop-blur-sm border border-blue-500/30 border-r-0`}
    >
      {/* THE FILLING GREEN BACKGROUND */}
      <div
        // THE FIX: Added z-0 to explicitly layer it above the blue background
        className="absolute top-0 left-0 h-full w-full bg-emerald-500 origin-left z-0"
        style={{
          transform: `scaleX(${toast.progress / 100})`,
          transitionProperty: 'transform',
          transitionDuration: toast.progress > 0 ? '1100ms' : '0ms',
          transitionTimingFunction: 'linear'
        }}
      />
      
      {/* THE TEXT */}
      {/* z-10 ensures the text and icon always stay perfectly visible above the green fill */}
      <div className="relative z-10 px-6 py-3 flex items-center gap-2">
        <CheckCircle2 size={18} className="text-white drop-shadow-sm" />
        <span className="drop-shadow-sm">{toast.message}</span>
      </div>
    </div>
  );
}