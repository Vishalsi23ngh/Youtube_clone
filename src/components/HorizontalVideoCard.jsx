import { useNavigate, useParams } from 'react-router-dom';

export default function HorizontalVideoCard({ video }) {
  const navigate = useNavigate();
  const { videoId: currentVideoId } = useParams(); 

  const videoId = video?.id?.videoId || video?.id;
  const title = video?.snippet?.title ?? "Untitled Video";
  const channel = video?.snippet?.channelTitle ?? "Unknown Channel";
  const thumbnail = video?.snippet?.thumbnails?.medium?.url || video?.snippet?.thumbnails?.default?.url || "";
  
  const isPlaying = currentVideoId === videoId;

  if (!videoId) return null; 

  return (
    <div 
      className={`flex gap-2.5 cursor-pointer mb-2.5 items-start p-2 rounded-lg border transition-colors duration-200 ${isPlaying ? 'bg-[#272727] border-[#444]' : 'bg-transparent border-transparent'}`} 
      onClick={() => navigate(`/video/${videoId}`)}
    >
      <div className="relative flex-shrink-0">
        <img 
          src={thumbnail} 
          alt={title} 
          className="w-[168px] h-[94px] rounded-lg object-cover bg-[#333]"
        />
        {isPlaying && (
          <div className="absolute bottom-[5px] right-[5px] bg-black/80 text-white text-[10px] py-0.5 px-1.5 rounded font-bold">
            PLAYING
          </div>
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <h4 className="m-0 mb-1 text-sm leading-snug text-white line-clamp-2">
          {title}
        </h4>
        <p className="m-0 text-xs text-[#aaaaaa] truncate">
          {channel}
        </p>
      </div>
    </div>
  );
}