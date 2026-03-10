import React from 'react';
import { Link } from 'react-router-dom';
import { MoreVertical } from 'lucide-react';
import { Video } from '../types';

interface VideoCardProps {
  video: Video;
}

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  return (
    <Link to={`/watch/${video.id}`} className="block mb-6 group">
      <div className="relative w-full aspect-video bg-slate-800 overflow-hidden">
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded font-medium">
          {video.duration}
        </div>
      </div>
      <div className="flex gap-3 p-3">
        <div 
          className="w-10 h-10 rounded-full shrink-0 bg-slate-700 overflow-hidden"
          style={{ backgroundImage: `url(${video.channelAvatar})`, backgroundSize: 'cover' }}
        >
          {!video.channelAvatar && <div className="w-full h-full bg-primary/20" />}
        </div>
        <div className="flex flex-col gap-1 flex-1">
          <h3 className="text-base font-semibold leading-tight line-clamp-2 text-slate-900 dark:text-slate-100">
            {video.title}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {video.channelName} • {video.views} views • {video.timestamp}
          </p>
        </div>
        <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
          <MoreVertical size={20} />
        </button>
      </div>
    </Link>
  );
};

export default VideoCard;
