import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CATEGORIES = [
  { id: '', name: 'All' },
  { id: '28', name: 'Science & Technology' },
  { id: '10', name: 'Music' },
  { id: '20', name: 'Gaming' },
  { id: '24', name: 'Entertainment' },
  { id: '27', name: 'Education' },
  { id: '22', name: 'Blogs' },
  { id: '23', name: 'Comedy' },
  { id: '1', name: 'Film & Animation' },
];

interface CategoryTabsProps {
  selectedCategory: string;
  onSelect: (categoryId: string) => void;
}

export default function CategoryTabs({ selectedCategory, onSelect }: CategoryTabsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative flex items-center py-3 px-4 glass-panel border-b border-white/5 sticky top-[61px] z-40 bg-[#09090b]/80 backdrop-blur-xl">
      <button 
        onClick={() => scroll('left')}
        className="absolute left-0 p-2 bg-gradient-to-r from-[#09090b] via-[#09090b]/80 to-transparent z-10 hidden md:flex items-center justify-center h-full w-12 text-zinc-400 hover:text-white"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      
      <div 
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scrollbar-hide px-2 w-full snap-x"
      >
        {CATEGORIES.map(cat => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelect(cat.id)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 snap-start
                ${isSelected 
                  ? 'bg-andtube-glossy text-white shadow-[0_0_15px_rgba(199,92,108,0.4)] border border-andtube-blush/30' 
                  : 'bg-zinc-800/50 text-zinc-300 hover:bg-zinc-700/60 border border-transparent hover:border-white/10'
                }
              `}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      <button 
        onClick={() => scroll('right')}
        className="absolute right-0 p-2 bg-gradient-to-l from-[#09090b] via-[#09090b]/80 to-transparent z-10 hidden md:flex items-center justify-center h-full w-12 text-zinc-400 hover:text-white"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
