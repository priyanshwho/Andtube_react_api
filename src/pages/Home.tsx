import { useState, useRef, useCallback } from 'react';
import Navbar from '../components/Navbar';
import CategoryTabs from '../components/CategoryTabs';
import VideoCard from '../components/VideoCard';
import SkeletonLoader from '../components/SkeletonLoader';
import VideoModal from '../components/VideoModal';
import { useVideos } from '../hooks/useVideos';
import type { VideoItem } from '../hooks/useVideos';

export default function Home() {
  const { 
    videos, 
    loading, 
    initialLoading,
    error, 
    hasMore, 
    loadMore,
    searchQuery,
    setSearchQuery,
    category,
    setCategory
  } = useVideos();

  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const observer = useRef<IntersectionObserver | null>(null);
  
  const lastVideoElementRef = useCallback((node: HTMLDivElement) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        loadMore();
      }
    });
    if (node) observer.current.observe(node);
  }, [loading, hasMore, loadMore]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      
      <div className="flex-1 flex">
        {/* Sidebar placeholder for a true YouTube feel */}
        <aside className="w-64 hidden xl:flex flex-col gap-2 p-4 border-r border-white/5 h-[calc(100vh-61px)] sticky top-[61px] overflow-y-auto scrollbar-hide">
          <div className="p-3 bg-zinc-800/40 rounded-xl border border-white/5 text-zinc-100 font-medium">
            Home
          </div>
          <div className="p-3 hover:bg-zinc-800/40 rounded-xl transition-colors text-zinc-400 hover:text-zinc-200 cursor-pointer">
            Shorts
          </div>
          <div className="p-3 hover:bg-zinc-800/40 rounded-xl transition-colors text-zinc-400 hover:text-zinc-200 cursor-pointer">
            Subscriptions
          </div>
          <div className="my-2 border-t border-white/5"></div>
          <div className="p-3 hover:bg-zinc-800/40 rounded-xl transition-colors text-zinc-400 hover:text-zinc-200 cursor-pointer">
            Library
          </div>
          <div className="p-3 hover:bg-zinc-800/40 rounded-xl transition-colors text-zinc-400 hover:text-zinc-200 cursor-pointer">
            History
          </div>
        </aside>

        <main className="flex-1 flex flex-col min-w-0">
          <CategoryTabs selectedCategory={category} onSelect={setCategory} />
          
          <div className="flex-1 p-4 md:p-6 pb-20">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl mb-6 flex items-center justify-between">
                <span>{error}</span>
                <button onClick={() => window.location.reload()} className="text-sm underline">Retry</button>
              </div>
            )}
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-x-4 gap-y-8">
              {initialLoading ? (
                Array.from({ length: 12 }).map((_, i) => <SkeletonLoader key={i} />)
              ) : (
                videos.map((video, index) => {
                  if (videos.length === index + 1) {
                    return (
                      <div ref={lastVideoElementRef} key={`${video.id}-${index}`}>
                        <VideoCard video={video} onClick={setSelectedVideo} />
                      </div>
                    );
                  }
                  return (
                    <VideoCard key={`${video.id}-${index}`} video={video} onClick={setSelectedVideo} />
                  );
                })
              )}
              
              {!initialLoading && loading && (
                Array.from({ length: 4 }).map((_, i) => <SkeletonLoader key={`load-${i}`} />)
              )}
            </div>

            {!initialLoading && !loading && videos.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-zinc-500">
                <div className="w-24 h-24 mb-4 opacity-20">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                </div>
                <h3 className="text-xl font-medium text-zinc-300 mb-2">No videos found</h3>
                <p>Try adjusting your search or category filter</p>
              </div>
            )}
          </div>
        </main>
      </div>

      <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
    </div>
  );
}
