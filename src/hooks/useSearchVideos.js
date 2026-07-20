import { useState, useEffect } from 'react';

export function useSearchVideos(selectedCategory, searchTerm) {
  const [videos, setVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchVideos = async () => {
      setIsLoading(true);
      setError(null);
      let url = "";

      if (searchTerm) {
        url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${searchTerm}&maxResults=50&type=video&key=${API_KEY}`;
      } else if (selectedCategory === "New" || selectedCategory === "All") {
        url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails&chart=mostPopular&maxResults=50&regionCode=IN&key=${API_KEY}`;
      } else {
        url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${selectedCategory}&maxResults=50&type=video&key=${API_KEY}`;
      }

      try {
        const res = await fetch(url, { signal });
        if (!res.ok) throw new Error("Failed to fetch videos");
        const data = await res.json();
        
        const videoItems = (selectedCategory === "New" && !searchTerm) 
          ? data.items 
          : data.items?.filter(item => item.id?.kind === "youtube#video") || [];
          
        setVideos(videoItems);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || "An error occurred fetching videos");
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchVideos();

    return () => {
      controller.abort();
    };
  }, [selectedCategory, searchTerm]);

  return { videos, isLoading, error };
}
