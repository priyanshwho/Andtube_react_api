export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  channelName: string;
  views: number;
  uploadedAt: string;
  duration: string;
  url?: string;
  description?: string;
  likes?: number;
  isFavorite?: boolean;
  isWatchLater?: boolean;
}

export interface ApiResponse {
  statusCode: number;
  data: {
    videos: Video[];
  };
  message: string;
  success: boolean;
}

export interface Category {
  id: string;
  name: string;
}
