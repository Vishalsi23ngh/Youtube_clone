import { useParams } from 'react-router-dom';
import VideoCard from './VideoCard';
import CategoryBar from './CategoryBar';
import { useApp } from '../context/AppContext';
import { useSearchVideos } from '../hooks/useSearchVideos';

export default function Feed() {
  const { searchTerm } = useParams();
  const { selectedCategory } = useApp();
  const { videos, isLoading, error } = useSearchVideos(selectedCategory, searchTerm);

  return (
    <section className="w-full flex flex-col h-full bg-[#0f0f0f]">
      <CategoryBar />

      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="p-8 text-center text-[#aaaaaa]">Loading videos...</div>
        ) : error ? (
          <div className="p-8 text-center text-red-500">{error}</div>
        ) : videos.length === 0 ? (
          <div className="p-8 text-center text-[#aaaaaa]">No videos found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
            {videos.map((video, index) => (
              <VideoCard video={video} key={index} /> 
            ))}
          </div>
        )}
      </div>
    </section>
  );
}