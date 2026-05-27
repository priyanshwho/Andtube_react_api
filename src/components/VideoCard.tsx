import { motion } from 'framer-motion';
import { Clock, CheckCircle2, Heart, BookmarkPlus } from 'lucide-react';
import type { VideoItem } from '../hooks/useVideos';
import { formatViewCount, formatPublishedDate, formatDuration } from '../utils/format';

interface VideoCardProps {
  video: VideoItem;
  onClick: (video: VideoItem) => void;
}

export default function VideoCard({ video, onClick }: VideoCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="group cursor-pointer flex flex-col gap-3"
      onClick={() => onClick(video)}
    >
      <div className="relative aspect-video rounded-xl overflow-hidden glass-panel border border-white/5">
        <motion.img 
          src={video.snippet.thumbnails.high?.url || video.snippet.thumbnails.medium.url} 
          alt={video.snippet.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
        
        {/* Hover Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 bg-black/80 backdrop-blur-sm text-white text-xs font-medium px-2 py-1 rounded flex items-center gap-1 border border-white/10 group-hover:bg-andtube-velvet/90 transition-colors">
          <Clock className="w-3 h-3" />
          {formatDuration(video.contentDetails.duration)}
        </div>

        {/* Hover Actions */}
        <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
          <button 
            className="p-2 bg-black/60 backdrop-blur-md rounded-full text-white hover:text-andtube-blush hover:bg-black/80 border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <Heart className="w-4 h-4" />
          </button>
          <button 
            className="p-2 bg-black/60 backdrop-blur-md rounded-full text-white hover:text-andtube-blush hover:bg-black/80 border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <BookmarkPlus className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex gap-3 px-1">
        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-andtube-wine to-zinc-800 flex-shrink-0 flex items-center justify-center text-white font-bold text-sm border border-white/10 shadow-[0_0_10px_rgba(183,110,121,0.2)]">
          {video.snippet.channelTitle.charAt(0)}
        </div>
        <div className="flex flex-col overflow-hidden">
          <h3 className="text-zinc-100 font-medium line-clamp-2 leading-tight group-hover:text-andtube-blush transition-colors">
            {video.snippet.title}
          </h3>
          <div className="flex items-center gap-1 mt-1.5 text-sm text-zinc-400 hover:text-zinc-300 transition-colors">
            {video.snippet.channelTitle}
            <CheckCircle2 className="w-3.5 h-3.5 text-zinc-500" />
          </div>
          <div className="flex items-center gap-1 text-xs text-zinc-500 mt-0.5">
            <span>{formatViewCount(video.statistics.viewCount)} views</span>
            <span className="w-1 h-1 rounded-full bg-zinc-600"></span>
            <span>{formatPublishedDate(video.snippet.publishedAt)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
