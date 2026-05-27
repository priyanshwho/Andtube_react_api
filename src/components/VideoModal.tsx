import { motion, AnimatePresence } from 'framer-motion';
import { X, ThumbsUp, MessageSquare, Share2 } from 'lucide-react';
import type { VideoItem } from '../hooks/useVideos';
import { formatViewCount, formatPublishedDate } from '../utils/format';

interface VideoModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

export default function VideoModal({ video, onClose }: VideoModalProps) {
  return (
    <AnimatePresence>
      {video && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
        >
          <div 
            className="absolute inset-0 bg-[#09090b]/90 backdrop-blur-sm"
            onClick={onClose}
          ></div>
          
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-5xl bg-zinc-950 border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col md:flex-row max-h-[90vh]"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/80 backdrop-blur-md rounded-full text-white transition-colors border border-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Video Player Placeholder */}
            <div className="w-full md:w-3/5 bg-black flex-shrink-0 relative group">
              <img 
                src={video.snippet.thumbnails.maxres?.url || video.snippet.thumbnails.high?.url} 
                alt={video.snippet.title}
                className="w-full h-full object-contain aspect-video"
              />
              {/* Play Button overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-andtube-glossy/90 flex items-center justify-center shadow-[0_0_30px_rgba(199,92,108,0.5)] transform group-hover:scale-110 transition-transform">
                  <div className="w-0 h-0 border-t-8 border-t-transparent border-l-[14px] border-l-white border-b-8 border-b-transparent ml-1"></div>
                </div>
              </div>
            </div>

            {/* Details Section */}
            <div className="flex-1 overflow-y-auto p-6 bg-gradient-to-b from-zinc-900 to-[#09090b] scrollbar-hide">
              <h2 className="text-xl md:text-2xl font-display font-bold text-white mb-2 leading-tight">
                {video.snippet.title}
              </h2>
              
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-white/5 flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-andtube-crimson to-andtube-velvet flex items-center justify-center text-white font-bold text-lg border border-white/10 shadow-[0_0_10px_rgba(183,110,121,0.2)]">
                    {video.snippet.channelTitle.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-medium text-white">{video.snippet.channelTitle}</h3>
                    <p className="text-xs text-zinc-400">1.2M subscribers</p>
                  </div>
                  <button className="ml-2 px-4 py-1.5 bg-zinc-100 hover:bg-white text-zinc-950 font-medium rounded-full text-sm transition-colors shadow-lg">
                    Subscribe
                  </button>
                </div>

                <div className="flex gap-2">
                  <button className="flex items-center gap-2 px-3 py-1.5 bg-zinc-800/80 hover:bg-zinc-700 border border-white/5 rounded-full text-sm font-medium transition-colors text-zinc-200">
                    <ThumbsUp className="w-4 h-4" />
                    {formatViewCount(video.statistics.likeCount)}
                  </button>
                  <button className="flex items-center gap-2 px-3 py-1.5 bg-zinc-800/80 hover:bg-zinc-700 border border-white/5 rounded-full text-sm font-medium transition-colors text-zinc-200">
                    <Share2 className="w-4 h-4" /> Share
                  </button>
                </div>
              </div>

              <div className="bg-zinc-800/40 rounded-xl p-4 border border-white/5 hover:bg-zinc-800/60 transition-colors cursor-pointer">
                <div className="flex gap-3 text-sm font-medium text-white mb-2">
                  <span>{Number(video.statistics.viewCount).toLocaleString()} views</span>
                  <span>{formatPublishedDate(video.snippet.publishedAt)}</span>
                </div>
                <p className="text-sm text-zinc-300 whitespace-pre-wrap leading-relaxed line-clamp-3 hover:line-clamp-none transition-all">
                  {video.snippet.description}
                </p>
              </div>
              
              <div className="mt-6 border-t border-white/5 pt-6">
                 <h4 className="text-white font-medium flex items-center gap-2 mb-4">
                   <MessageSquare className="w-4 h-4" /> Comments
                 </h4>
                 <div className="text-zinc-500 text-sm text-center py-8 glass-panel rounded-xl">
                   Comments are turned off for this preview.
                 </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
