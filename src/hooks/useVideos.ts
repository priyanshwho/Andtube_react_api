import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'https://api.freeapi.app/api/v1/public/youtube/videos';

export interface VideoSnippet {
  publishedAt: string;
  channelId: string;
  title: string;
  description: string;
  thumbnails: {
    default: { url: string; width: number; height: number };
    medium: { url: string; width: number; height: number };
    high: { url: string; width: number; height: number };
    standard?: { url: string; width: number; height: number };
    maxres?: { url: string; width: number; height: number };
  };
  channelTitle: string;
  categoryId: string;
}

export interface VideoContentDetails {
  duration: string;
}

export interface VideoStatistics {
  viewCount: string;
  likeCount: string;
}

export interface VideoItem {
  id: string;
  snippet: VideoSnippet;
  contentDetails: VideoContentDetails;
  statistics: VideoStatistics;
}

export interface VideoData {
  kind: string;
  items: VideoItem;
}

export interface UseVideosReturn {
  videos: VideoItem[];
  loading: boolean;
  initialLoading: boolean;
  error: string | null;
  hasMore: boolean;
  loadMore: () => void;
  setSearchQuery: (query: string) => void;
  setCategory: (categoryId: string) => void;
  searchQuery: string;
  category: string;
}

export function useVideos(): UseVideosReturn {
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  
  // Client-side filtering state
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState(''); // Empty string means "All"

  const fetchVideos = async (pageNumber: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_URL}?page=${pageNumber}&limit=12`);
      const responseData = response.data.data;
      
      const newVideos = responseData.data.map((item: VideoData) => item.items);

      setVideos(prev => {
        const existingIds = new Set(prev.map(v => v.id));
        const filteredNew = newVideos.filter((v: VideoItem) => !existingIds.has(v.id));
        return [...prev, ...filteredNew];
      });

      setHasMore(responseData.nextPage);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch videos');
    } finally {
      setLoading(false);
      if (pageNumber === 1) {
        setInitialLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchVideos(page);
  }, [page]);

  const loadMore = () => {
    if (!loading && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  // Client-side filtering
  const filteredVideos = videos.filter(video => {
    const titleMatch = video.snippet.title.toLowerCase().includes(searchQuery.toLowerCase());
    const channelMatch = video.snippet.channelTitle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSearch = titleMatch || channelMatch;
    
    // Using simple mapping since API provides categoryId integers like "28", "24"
    const matchesCategory = category === '' || video.snippet.categoryId === category;
    
    return matchesSearch && matchesCategory;
  });

  return {
    videos: filteredVideos,
    loading,
    initialLoading,
    error,
    hasMore,
    loadMore,
    setSearchQuery,
    setCategory,
    searchQuery,
    category
  };
}
