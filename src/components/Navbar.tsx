import React from 'react';
import { Tv, Cast, Bell, Search, User } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-background-light dark:bg-background-dark border-b border-slate-200 dark:border-primary/10">
      <div className="flex items-center gap-2">
        <div className="text-primary">
          <Tv size={28} />
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">DeepTube</span>
      </div>
      <div className="flex items-center gap-5">
        <Cast size={24} className="text-slate-700 dark:text-slate-100" />
        <Bell size={24} className="text-slate-700 dark:text-slate-100" />
        <Search size={24} className="text-slate-700 dark:text-slate-100" />
        <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
          <User size={18} className="text-primary" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
