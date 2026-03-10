import React from 'react';
import { CATEGORIES, VIDEOS } from '../types';
import Navbar from '../components/Navbar';
import VideoCard from '../components/VideoCard';
import CTASection from '../components/CTASection';
import { motion } from 'motion/react';

const HomeFeed: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-24"
    >
      <Navbar />
      
      {/* Categories Strip */}
      <div className="flex gap-3 p-3 overflow-x-auto no-scrollbar whitespace-nowrap bg-background-light dark:bg-background-dark sticky top-[57px] z-40">
        {CATEGORIES.map((cat, i) => (
          <button 
            key={cat}
            className={`flex h-9 shrink-0 items-center justify-center rounded-xl px-4 text-sm font-medium transition-colors ${
              i === 0 
                ? 'bg-slate-900 dark:bg-slate-100 text-slate-100 dark:text-slate-900' 
                : 'bg-slate-200 dark:bg-primary/20 text-slate-700 dark:text-slate-100 hover:bg-slate-300 dark:hover:bg-primary/30'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <main>
        <VideoCard video={VIDEOS[0]} />
        <CTASection />
        <VideoCard video={VIDEOS[1]} />
        <VideoCard video={VIDEOS[2]} />
      </main>
    </motion.div>
  );
};

export default HomeFeed;
