import React from 'react';
import { 
  ArrowLeft, 
  Settings, 
  Compass, 
  Globe, 
  Gem, 
  Brain, 
  ArrowRight, 
  Heart, 
  MessageCircle, 
  Share2, 
  Plus 
} from 'lucide-react';
import { motion } from 'motion/react';

const DeepDiveMode: React.FC = () => {
  const modes = [
    {
      id: 'unexplored',
      title: 'Unexplored',
      subtitle: 'Discover untouched territories',
      description: 'Venture into the unknown where no data has mapped the terrain before.',
      icon: Compass,
      color: 'bg-primary',
      textColor: 'text-primary',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzwtwPUDZMT4Th6gK0szH0ChTM04VP-sW6BGDG9uCEz0AALmYGsRPi4m8asSuH-FimexP_4UZWKpELUYlKy26GWQA2Bv1EfIHMaLvp-sEG9nW-OOW76pVD0LVkofqgNP12i9hoCKJYqO0gyYNf7A-3onQRlTeLYRg6fREfiJ1g-C-nN_vjA2ExfUdz2gh_s3QqO3nGaU4OqwCV6iqmbeZ67_V8ptsi8tLOfZzLYsFvSbiLgoI2GHy9ZI-ugFXLy3NWd2SaLqRbOg',
      likes: '12.4k',
      comments: '842'
    },
    {
      id: 'global',
      title: 'Global',
      subtitle: 'Connect with the world',
      description: 'Broaden your horizons with real-time insights from across the globe.',
      icon: Globe,
      color: 'bg-blue-600',
      textColor: 'text-blue-400',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFunT0qAph8TmHBH5n_TohJ_VR87TgEfvs6fOITwvTHW9k_FgpL3Ool8TSRee1Z3rcE7YSK6nrSfOXV5kcGGr4thsTH-evX-HlEHnFoQmL2s3ttKoI_EXPBQjJ1-Gk3jzx25S-55TqD5_2HXmU2__5cbMwmMIzOw6lUTvabJxlt0t25eUYbfUgZCQ36Ft47Jiw5Jh_TT4UYYkGqXz_lU-KvRA3EzvhfsFsDvfmWRjXW_Mt5Ik13Ubdhon8T8CxVd3O01hoTLTuYA',
      likes: '8.2k',
      comments: '321'
    },
    {
      id: 'hidden-gem',
      title: 'Hidden Gem',
      subtitle: 'Find the rare treasures',
      description: 'Uncover rare patterns and unique stories hidden in plain sight.',
      icon: Gem,
      color: 'bg-amber-500',
      textColor: 'text-amber-400',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkOxw6QMa3M55B8JGQCEBwa-hIwlPcxuHFkjcWiZPzSaYLEsI4cpK8NptpHGxzE4AUH8H_ubZ34LbUfGftMYhSn5CayIYDXHMUJ09Wz-uV2M8pYW47gJX3tDJ22OsxxnIHw3soA8xHv0kbOPcPVSlJnqwtQBmquWFxaewg8SAo3IMGLEHQZIiKY5bzXtrPXFG3VgZ2QcZFn_Ljufd4qZvxCZvLFN7WGig4bcVn6iGifJkxGWmh5nKs7hmiAFMhNxaSxh7qWHIUFQ',
      likes: '15.9k',
      comments: '1.1k'
    }
  ];

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-background-dark">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-4 bg-gradient-to-b from-background-dark/80 to-transparent">
        <button className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-100/10 hover:bg-slate-100/20 transition-colors">
          <ArrowLeft className="text-white" size={24} />
        </button>
        <h1 className="text-white text-lg font-bold tracking-tight">Select DeepDive Mode</h1>
        <button className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-100/10 hover:bg-slate-100/20 transition-colors">
          <Settings className="text-white" size={24} />
        </button>
      </header>

      {/* Main Content (Vertical Scroll Snap Container) */}
      <main className="flex-1 overflow-y-auto snap-y snap-mandatory no-scrollbar">
        {modes.map((mode) => (
          <section key={mode.id} className="relative h-full w-full snap-start overflow-hidden flex flex-col justify-end p-6 pb-24">
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/20 to-transparent z-10"></div>
              <img 
                src={mode.image} 
                alt={mode.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="relative z-10 flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <div className={`${mode.color} p-3 rounded-xl flex items-center justify-center`}>
                  <mode.icon className="text-white" size={32} />
                </div>
                <div>
                  <h2 className="text-white text-3xl font-bold">{mode.title}</h2>
                  <p className={`${mode.textColor} font-medium`}>{mode.subtitle}</p>
                </div>
              </div>
              <p className="text-slate-300 mt-2 max-w-xs">{mode.description}</p>
              <button className={`${mode.color} text-white font-bold py-4 px-8 rounded-xl w-fit flex items-center gap-2 mt-4 active:scale-95 transition-transform`}>
                Start Exploration <ArrowRight size={20} />
              </button>
            </div>

            {/* Right Side Overlay Controls */}
            <div className="absolute right-4 bottom-32 z-20 flex flex-col gap-6 text-white">
              <div className="flex flex-col items-center gap-1">
                <div className="w-12 h-12 rounded-full glass-effect flex items-center justify-center">
                  <Heart size={24} />
                </div>
                <span className="text-xs font-bold">{mode.likes}</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-12 h-12 rounded-full glass-effect flex items-center justify-center">
                  <MessageCircle size={24} />
                </div>
                <span className="text-xs font-bold">{mode.comments}</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-12 h-12 rounded-full glass-effect flex items-center justify-center">
                  <Share2 size={24} />
                </div>
                <span className="text-xs font-bold">Share</span>
              </div>
            </div>
          </section>
        ))}
      </main>

      {/* Center Add Button */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30">
        <div className="bg-primary w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-primary/40 ring-4 ring-background-dark">
          <Plus className="text-white" size={32} />
        </div>
      </div>
    </div>
  );
};

export default DeepDiveMode;
