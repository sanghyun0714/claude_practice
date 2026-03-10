import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, PlayCircle, Waves, Library, Clapperboard } from 'lucide-react';

const BottomNav: React.FC = () => {
  const location = useLocation();
  
  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: PlayCircle, label: 'Shorts', path: '/shorts' },
    { icon: Waves, label: 'DeepDive', path: '/deepdive', special: true },
    { icon: Clapperboard, label: 'Subscriptions', path: '/subs' },
    { icon: Library, label: 'Library', path: '/library' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background-light dark:bg-background-dark border-t border-slate-200 dark:border-primary/10 pb-safe">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          if (item.special) {
            return (
              <Link 
                key={item.label}
                to={item.path} 
                className={`flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'text-slate-500 dark:text-slate-400'}`}
              >
                <div className="relative">
                  <Icon size={32} className={isActive ? 'fill-current' : ''} />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                </div>
                <span className={`text-[10px] ${isActive ? 'font-bold' : 'font-medium'}`}>{item.label}</span>
              </Link>
            );
          }

          return (
            <Link 
              key={item.label}
              to={item.path} 
              className={`flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'text-slate-500 dark:text-slate-400'}`}
            >
              <Icon size={26} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
