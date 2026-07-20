import { useNavigate } from 'react-router-dom';
import { useChannelIcon } from '../hooks/useChannelIcon';

export default function VideoCard({ video }) {
  const { channelIcon } = useChannelIcon(video?.snippet?.channelId);
  const navigate = useNavigate();

  const videoId = video?.id?.videoId || video?.id;
  const thumbnail = video?.snippet?.thumbnails?.high?.url;
  const title = video?.snippet?.title ?? "Untitled Video";
  const channelTitle = video?.snippet?.channelTitle ?? "Unknown Channel";

  const handleClick = () => {
    if (videoId) navigate(`/video/${videoId}`);
  };

  return (
    <div 
      className="flex flex-col gap-3 cursor-pointer p-2 rounded-lg hover:bg-neutral-800 transition-colors duration-200"
      onClick={handleClick}
    >
      <img 
        src={thumbnail} 
        className="w-full aspect-video object-cover rounded-xl bg-neutral-900" 
        alt={title} 
      />
      <div className="flex gap-3 px-1">
        <img 
          src={channelIcon || thumbnail} 
          className="w-9 h-9 rounded-full object-cover mt-1 bg-neutral-900" 
          alt={channelTitle} 
        />
        <div className="flex flex-col">
          <h4 className="text-white text-sm font-semibold line-clamp-2 leading-tight">
            {title}
          </h4>
          <p className="text-neutral-400 text-sm mt-1">
            {channelTitle}
          </p>
        </div>
      </div>
    </div>
  );
}