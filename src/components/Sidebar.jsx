import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Sidebar() {
  const { selectedCategory, setSelectedCategory } = useApp();
  const navigate = useNavigate();

  const links = [
    { name: 'Music', icon: '/img/home.PNG' },
    { name: 'Latest Trailers', icon: '/img/explore.PNG' },
    { name: 'Java & Spring Boot', icon: '/img/library.PNG' },
    { name: 'Fitness & Lifting', icon: '/img/library.PNG' },
    { name: 'K-Pop', icon: '/img/library.PNG' },
  ];

  const handleCategoryClick = (name) => {
    setSelectedCategory(name);
    navigate('/');
  };

  return (
    <aside className="w-64 h-full bg-[#0f0f0f] overflow-y-auto px-3 py-2 flex-shrink-0 hidden md:block border-r border-neutral-800">
      <h3 className="px-4 text-neutral-400 text-sm font-semibold mb-2 mt-2 uppercase tracking-wide">
        Discover
      </h3>
      <div>
        {links.map((link) => {
          const isActive = selectedCategory === link.name;
          return (
            <button 
              key={link.name}
              onClick={() => handleCategoryClick(link.name)}
              className={`w-full flex items-center px-4 py-3 rounded-lg mb-1 transition-colors ${isActive ? 'bg-neutral-800 text-white font-medium' : 'text-neutral-200 hover:bg-neutral-800'}`}
            >
              <img src={link.icon} className="h-6 mr-5 invert opacity-80" alt={`${link.name} icon`} />
              <span className="text-sm">{link.name}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}