import { useApp } from '../context/AppContext';

export default function CategoryBar() {
  const { selectedCategory, setSelectedCategory } = useApp();
  
  const categories = ['All', 'JavaScript', 'HTML', 'Videos', 'Music'];

  return (
    <div className="flex items-center overflow-x-auto px-4 py-3 gap-3 sticky top-0 bg-[#0f0f0f] z-10 border-b border-neutral-800 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      {categories.map((category) => (
        <button 
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`whitespace-nowrap px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${selectedCategory === category ? 'bg-white text-black' : 'bg-[#272727] text-white hover:bg-[#3f3f3f]'}`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
