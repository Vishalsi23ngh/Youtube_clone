import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const { isSidebarOpen, setIsSidebarOpen } = useApp();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm) {
      navigate(`/search/${searchTerm}`);
    }
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <nav className="fixed top-0 left-0 w-full h-16 bg-[#0f0f0f] flex items-center px-4 md:px-6 z-50">
      <div 
        className="w-5 h-2.5 relative cursor-pointer mr-6 flex flex-col justify-between"
        onClick={toggleSidebar}
      >
        <span className="w-full h-[2px] bg-neutral-400"></span>
        <span className="w-full h-[2px] bg-neutral-400"></span>
        <span className="w-full h-[2px] bg-neutral-400"></span>
      </div>
      
      <Link to="/" className="flex items-center"> 
        <img src="/img/logo.PNG" className="h-6 md:h-7 cursor-pointer" alt="youtube-icon" />
      </Link>
      
      <div className="flex-1 flex justify-center px-4 max-w-3xl mx-auto">
        <form onSubmit={handleSearch} className="flex w-full items-center">
          <input 
            type="text" 
            className="flex-1 bg-neutral-900 border border-neutral-700 text-white px-4 py-2 rounded-l-full focus:outline-none focus:border-blue-500" 
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="bg-neutral-800 border border-l-0 border-neutral-700 px-5 py-2 rounded-r-full hover:bg-neutral-700 transition-colors">
            <img src="/img/search.PNG" className="h-5 invert opacity-70" alt="search icon" />
          </button>
        </form>
      </div>
      
      <div className="flex items-center gap-4 ml-auto">
        <img src="/img/video.PNG" className="h-6 cursor-pointer invert opacity-80 hover:opacity-100 transition-opacity hidden md:block" alt="create-video-icon" />
        <img src="/img/grid.PNG" className="h-6 cursor-pointer invert opacity-80 hover:opacity-100 transition-opacity hidden sm:block" alt="create-grid-icon" />
        <img src="/img/bell.PNG" className="h-6 cursor-pointer invert opacity-80 hover:opacity-100 transition-opacity" alt="create-bell-icon" />
        <div className="w-8 h-8 rounded-full overflow-hidden cursor-pointer">
          <img src="/img/profile-pic.png" className="w-full h-full object-cover" alt="profile" />
        </div>
      </div>
    </nav>
  );
}