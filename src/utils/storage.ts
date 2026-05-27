const FAVORITES_KEY = 'andtube_favorites';
const WATCH_LATER_KEY = 'andtube_watch_later';
const RECENTLY_VIEWED_KEY = 'andtube_recently_viewed';
const THEME_KEY = 'andtube_theme';

export const toggleFavorite = (videoId: string) => {
  const favorites = getFavorites();
  if (favorites.includes(videoId)) {
    const filtered = favorites.filter(id => id !== videoId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(filtered));
  } else {
    favorites.push(videoId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }
};

export const getFavorites = (): string[] => {
  try {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const isFavorite = (videoId: string): boolean => {
  return getFavorites().includes(videoId);
};

export const toggleWatchLater = (videoId: string) => {
  const watchLater = getWatchLater();
  if (watchLater.includes(videoId)) {
    const filtered = watchLater.filter(id => id !== videoId);
    localStorage.setItem(WATCH_LATER_KEY, JSON.stringify(filtered));
  } else {
    watchLater.push(videoId);
    localStorage.setItem(WATCH_LATER_KEY, JSON.stringify(watchLater));
  }
};

export const getWatchLater = (): string[] => {
  try {
    const data = localStorage.getItem(WATCH_LATER_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const isWatchLater = (videoId: string): boolean => {
  return getWatchLater().includes(videoId);
};

export const addToRecentlyViewed = (videoId: string) => {
  const recentlyViewed = getRecentlyViewed();
  const filtered = recentlyViewed.filter(id => id !== videoId);
  filtered.unshift(videoId);
  const limited = filtered.slice(0, 10);
  localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(limited));
};

export const getRecentlyViewed = (): string[] => {
  try {
    const data = localStorage.getItem(RECENTLY_VIEWED_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const setTheme = (isDark: boolean) => {
  localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
};

export const getTheme = (): 'dark' | 'light' => {
  try {
    const theme = localStorage.getItem(THEME_KEY);
    return (theme as 'dark' | 'light') || 'dark';
  } catch {
    return 'dark';
  }
};
