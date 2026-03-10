import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  Volume2, 
  Settings, 
  Maximize2, 
  ThumbsUp, 
  Share2, 
  Download, 
  PlusSquare,
  Sparkles,
  ChevronDown,
  User
} from 'lucide-react';
import { VIDEOS, RELATED_VIDEOS } from '../types';
import { motion } from 'motion/react';

const VideoPlayer: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const video = VIDEOS.find(v => v.id === id) || VIDEOS[0];

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      className="relative flex h-screen w-full flex-col overflow-hidden max-w-md mx-auto border-x border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark"
    >
      {/* Top Video Player Section */}
      <div className="w-full aspect-video bg-black relative flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60" 
          style={{ backgroundImage: `url(${video.thumbnail})` }}
        />
        <button className="z-10 flex shrink-0 items-center justify-center rounded-full w-16 h-16 bg-black/50 text-white backdrop-blur-sm border border-white/20">
          <Play fill="white" size={32} />
        </button>
        
        {/* Video Controls Overlay */}
        <div className="absolute inset-x-0 bottom-0 px-4 py-3 bg-gradient-to-t from-black/80 to-transparent">
          <div className="flex h-1 items-center justify-center mb-2">
            <div className="h-1 flex-1 rounded-full bg-primary"></div>
            <div className="relative">
              <div className="absolute -left-1.5 -top-1.5 w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(236,91,19,0.8)]"></div>
            </div>
            <div className="h-1 w-2/3 rounded-full bg-white/30"></div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Pause size={16} className="text-white" />
              <Volume2 size={16} className="text-white" />
              <p className="text-white text-xs font-medium tracking-wide">0:42 / {video.duration}</p>
            </div>
            <div className="flex items-center gap-3">
              <Settings size={16} className="text-white" />
              <Maximize2 size={16} className="text-white" />
            </div>
          </div>
        </div>

        <button 
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 z-20 p-2 bg-black/20 rounded-full text-white backdrop-blur-sm"
        >
          <ArrowLeft size={20} />
        </button>
      </div>

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto pb-20 no-scrollbar">
        {/* Video Title & Stats */}
        <div className="p-4">
          <h1 className="text-slate-900 dark:text-slate-100 text-xl font-bold leading-tight mb-2">
            {video.title}
          </h1>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>{video.views} views</span>
            <span>•</span>
            <span>{video.timestamp}</span>
            <span className="font-medium text-primary">#SpaceX #Mars</span>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="flex items-center gap-2 px-4 pb-4 overflow-x-auto no-scrollbar">
          <button className="flex items-center gap-2 bg-slate-200 dark:bg-primary/20 hover:bg-primary/30 text-slate-900 dark:text-primary px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap">
            <ThumbsUp size={18} /> {video.likes || '42k'}
          </button>
          <button className="flex items-center gap-2 bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap">
            <Share2 size={18} /> Share
          </button>
          <button className="flex items-center gap-2 bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap">
            <Download size={18} /> Download
          </button>
          <button className="flex items-center gap-2 bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap">
            <PlusSquare size={18} /> Save
          </button>
        </div>

        {/* Channel Bar */}
        <div className="flex items-center justify-between px-4 py-3 border-y border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-background-dark/50">
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-full bg-cover bg-center border border-primary/20" 
              style={{ backgroundImage: `url(${video.channelAvatar})` }}
            />
            <div>
              <p className="text-slate-900 dark:text-slate-100 text-sm font-bold">{video.channelName}</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs">{video.subscribers || '8.4M'} subscribers</p>
            </div>
          </div>
          <button className="bg-slate-900 dark:bg-slate-100 text-white dark:text-background-dark px-4 py-1.5 rounded-full text-sm font-bold">
            Subscribe
          </button>
        </div>

        {/* Gamification Button */}
        <div className="p-4">
          <button className="w-full flex items-center justify-center gap-3 bg-primary text-white h-14 rounded-xl font-bold shadow-lg shadow-primary/20 hover:brightness-110 active:scale-[0.98] transition-all">
            <Sparkles size={20} />
            <span>Complete Exploration (+150 XP)</span>
          </button>
        </div>

        {/* Description Preview */}
        <div className="mx-4 p-3 bg-slate-100 dark:bg-slate-800/50 rounded-xl">
          <p className="text-sm font-bold mb-1">Description</p>
          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
            {video.description || "In this episode, we dive deep into the architectural challenges of building the first permanent habitats on the red planet. Join us as we explore the..."}
          </p>
        </div>

        {/* Comments Preview */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold">Comments <span className="text-slate-500 dark:text-slate-400 font-normal ml-1">1,204</span></h3>
            <ChevronDown size={18} className="text-slate-400" />
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <User size={16} className="text-primary" />
            </div>
            <div className="flex-1 bg-slate-100 dark:bg-slate-800/30 p-2 rounded-lg">
              <p className="text-xs text-slate-700 dark:text-slate-300">The visuals of the dome structure are absolutely breathtaking. Can't wait for 2050!</p>
            </div>
          </div>
        </div>

        {/* Related Videos */}
        <div className="px-4 space-y-4">
          {RELATED_VIDEOS.map(rv => (
            <div key={rv.id} className="flex gap-3">
              <div 
                className="w-32 aspect-video rounded-lg bg-cover bg-center shrink-0" 
                style={{ backgroundImage: `url(${rv.thumbnail})` }}
              />
              <div className="flex flex-col justify-center">
                <p className="text-sm font-bold line-clamp-2 text-slate-900 dark:text-slate-100">{rv.title}</p>
                <p className="text-xs text-slate-500 mt-1">{rv.channelName} • {rv.views} views</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default VideoPlayer;
