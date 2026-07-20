import { useState, useEffect } from 'react';

export function useVideoDetails(videoId) {
  const [videoDetails, setVideoDetails] = useState(null);
  const [comments, setComments] = useState([]);
  const [suggestedVideos, setSuggestedVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!videoId) return;

    const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
    const controller = new AbortController();
    const signal = controller.signal;

    setIsLoading(true);
    setError(null);
    setVideoDetails(null);
    setComments([]);
    setSuggestedVideos([]);

    const fetchVideoAndSuggestions = async () => {
      const detailRes = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${videoId}&key=${API_KEY}`, { signal });
      if (!detailRes.ok) throw new Error("Failed to fetch video details");
      const detailData = await detailRes.json();
      
      if (detailData.items && detailData.items.length > 0) {
        const videoInfo = detailData.items[0];
        setVideoDetails(videoInfo);
        
        const titleKeywords = videoInfo.snippet?.title?.split(' ').slice(0, 3).join(' ') || '';
        const searchQuery = encodeURIComponent(titleKeywords);
        
        const suggestRes = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&q=${searchQuery}&type=video&maxResults=1&key=${API_KEY}`, { signal });
        if (!suggestRes.ok) throw new Error("Failed to fetch suggestions");
        const suggestData = await suggestRes.json();
        
        if (suggestData.items) {
          const filteredVideos = suggestData.items.filter(item => item.id?.kind === 'youtube#video');
          setSuggestedVideos(filteredVideos);
        }
      } else {
        throw new Error("Video not found");
      }
    };

    const fetchComments = async () => {
      const res = await fetch(`https://www.googleapis.com/youtube/v3/commentThreads?key=${API_KEY}&part=snippet&videoId=${videoId}&maxResults=100`, { signal });
      if (!res.ok) throw new Error("Failed to fetch comments");
      const data = await res.json();
      if (data.items) {
        setComments(data.items);
      }
    };

    Promise.all([fetchVideoAndSuggestions(), fetchComments()])
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message || "Failed to load video data");
        }
      })
      .finally(() => {
        setIsLoading(false);
      });

    return () => {
      controller.abort();
    };
  }, [videoId]);

  return { videoDetails, comments, suggestedVideos, isLoading, error };
}
