import React from 'react';
import { Waves } from 'lucide-react';
import { motion } from 'motion/react';

const CTASection: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="mx-4 my-8 p-6 rounded-xl bg-gradient-to-br from-primary to-[#9e3a09] text-white shadow-xl shadow-primary/20"
    >
      <div className="flex flex-col items-center text-center gap-4">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-white/20 backdrop-blur-md">
          <Waves size={36} />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Escape the Algorithm</h2>
          <p className="text-white/90 text-sm mt-1">Tired of the same loops? Dive into something unpredictable and profound.</p>
        </div>
        <button className="w-full py-3 bg-white text-primary font-bold rounded-lg shadow-lg hover:bg-slate-100 active:scale-95 transition-transform">
          [DIVE]
        </button>
      </div>
    </motion.div>
  );
};

export default CTASection;
