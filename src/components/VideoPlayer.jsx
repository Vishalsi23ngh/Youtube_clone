import { useState } from 'react';
import { useParams } from 'react-router-dom';
import HorizontalVideoCard from './HorizontalVideoCard';
import { useVideoDetails } from '../hooks/useVideoDetails';

// --- HELPER FUNCTIONS ---
const formatViews = (views) => {
  if (!views) return '0';
  if (views >= 1000000) return (views / 1000000).toFixed(1) + 'M';
  if (views >= 1000) return (views / 1000).toFixed(1) + 'K';
  return views;
};

const formatTimeAgo = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const seconds = Math.floor((new Date() - date) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " years ago";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " months ago";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " days ago";
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + " hours ago";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + " minutes ago";
  return "Just now";
};

export default function VideoPlayer() {
  const { videoId } = useParams();
  const { videoDetails, comments, suggestedVideos, isLoading, error } = useVideoDetails(videoId);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  return (
    <div className="bg-[#0f0f0f] min-h-screen text-white w-full box-border">
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 px-4 md:px-6 lg:px-12 pt-6 pb-6 items-start w-full">
      
      {/* LEFT COLUMN (70%) */}
      <div className="w-full lg:w-[70%] min-w-0">
        
        <div className="w-full aspect-video bg-black rounded-2xl overflow-hidden">
          {videoId ? (
            <iframe 
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} 
              className="w-full h-full rounded-2xl"
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
              title={videoDetails?.snippet?.title ?? "YouTube Video"}
            />
          ) : (
            <p className="p-5">No Video ID provided.</p>
          )}
        </div>

        {error ? (
          <div className="py-5 text-red-500 text-lg">{error}</div>
        ) : isLoading ? (
          <div className="py-5 text-[#aaaaaa] text-lg">Loading video details...</div>
        ) : (
          <>
            {videoDetails && (
              <div className="mt-4">
                <h2 className="text-xl font-bold m-0 mb-2.5">
                  {videoDetails?.snippet?.title}
                </h2>
                
                <div className="flex justify-between items-center pb-4">
                  <div className="flex items-center gap-2.5">
                    <img src="/img/profile-pic.png" alt={videoDetails?.snippet?.channelTitle ?? "Channel"} className="w-10 h-10 rounded-full" />
                    <div>
                      <h3 className="m-0 text-base font-bold">{videoDetails?.snippet?.channelTitle}</h3>
                      <p className="m-0 mt-0.5 text-[#aaaaaa] text-xs">Subscribed</p>
                    </div>
                    <button className="ml-4 bg-white text-black border-none rounded-full py-2.5 px-4 font-bold cursor-pointer">
                      Subscribe
                    </button>
                  </div>

                  <div className="flex gap-2.5">
                    <div className="flex bg-[#272727] rounded-full overflow-hidden">
                      <button className="py-2 px-4 bg-transparent text-white border-none border-r border-[#444] cursor-pointer flex items-center gap-2">
                        <img src="/img/liked video.PNG" alt="like" className="w-5 invert" />
                        {formatViews(videoDetails?.statistics?.likeCount)}
                      </button>
                      <button className="py-2 px-4 bg-transparent text-white border-none cursor-pointer flex items-center">
                        <img src="/img/liked video.PNG" alt="dislike" className="w-5 invert rotate-180" />
                      </button>
                    </div>
                  </div>
                </div>

                <div 
                  onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
                  className="bg-[#272727] rounded-xl p-3 mt-2.5 cursor-pointer text-sm transition-colors duration-200 hover:bg-[#3f3f3f]"
                >
                  <p className="font-bold m-0 mb-1.5">
                    {formatViews(videoDetails?.statistics?.viewCount)} views • {formatTimeAgo(videoDetails?.snippet?.publishedAt)}
                  </p>
                  
                  <div className="whitespace-pre-wrap leading-relaxed">
                    {isDescriptionExpanded 
                      ? videoDetails?.snippet?.description 
                      : `${videoDetails?.snippet?.description?.slice(0, 150) ?? ''}...`}
                  </div>
                  
                  <p className="m-0 mt-2.5 font-bold">
                    {isDescriptionExpanded ? 'Show less' : '...more'}
                  </p>
                </div>
              </div>
            )}
            
            <div className="mt-5">
              <h3 className="mb-5 text-lg">
                {comments?.length > 0 ? formatViews(videoDetails?.statistics?.commentCount ?? comments.length) : '0'} Comments
              </h3>
              <ul className="list-none p-0 m-0">
                {comments?.map((item, index) => {
                  const comment = item?.snippet?.topLevelComment?.snippet;
                  if (!comment) return null;
                  return (
                    <li key={index} className="flex gap-4 mb-6">
                      <img src={comment.authorProfileImageUrl} alt={comment.authorDisplayName ?? "User profile"} className="w-10 h-10 rounded-full" />
                      <div>
                        <div className="text-[13px] font-bold mb-1.5 flex gap-2 items-center">
                          {comment.authorDisplayName}
                          <span className="font-normal text-[#aaaaaa] text-xs">
                            {formatTimeAgo(comment.publishedAt)}
                          </span>
                        </div>
                        <div className="text-sm leading-relaxed break-words">
                          {comment.textDisplay}
                        </div>
                        <div className="flex gap-4 mt-2.5 items-center text-[#aaaaaa] text-xs">
                          <span className="flex items-center gap-1 cursor-pointer">
                            <img src="/img/liked video.PNG" alt="like" className="w-3.5 invert-[0.7]"/> 
                            {formatViews(comment.likeCount)}
                          </span>
                          <span className="flex items-center cursor-pointer">
                            <img src="/img/liked video.PNG" alt="dislike" className="w-3.5 invert-[0.7] rotate-180"/>
                          </span>
                          <span className="font-bold cursor-pointer">Reply</span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </>
        )}
      </div>

      {/* RIGHT COLUMN (30%) */}
      <div className="w-full lg:w-[30%] flex-1 min-w-[300px]">
        <h3 className="mb-4 text-lg">Up Next</h3>
        <div className="flex flex-col">
          {isLoading ? (
            <p className="text-[#aaaaaa]">Loading suggestions...</p>
          ) : suggestedVideos?.length > 0 ? (
            suggestedVideos.map((video, index) => (
              <HorizontalVideoCard video={video} key={index} />
            ))
          ) : (
            <p className="text-[#aaaaaa]">No suggestions available.</p>
          )}
        </div>
      </div>

    </div>
    </div>
  );
}