import { useState, useEffect } from 'react';

export function useChannelIcon(channelId) {
  const [channelIcon, setChannelIcon] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!channelId) return;

    const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchChannelIcon = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=snippet&id=${channelId}&key=${API_KEY}`, { signal });
        if (!res.ok) throw new Error("Failed to fetch channel icon");
        const data = await res.json();
        setChannelIcon(data.items?.[0]?.snippet?.thumbnails?.high?.url || "");
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || "Failed to load icon");
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchChannelIcon();

    return () => {
      controller.abort();
    };
  }, [channelId]);

  return { channelIcon, isLoading, error };
}
