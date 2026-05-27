import { Search, Bell, Menu, PlaySquare } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Navbar({ searchQuery, setSearchQuery }: NavbarProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-white/10 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <Menu className="w-5 h-5 text-zinc-300" />
        </button>
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="bg-andtube-glossy p-1.5 rounded-lg group-hover:bg-andtube-crimson transition-colors shadow-[0_0_15px_rgba(199,92,108,0.3)]">
            <PlaySquare className="w-5 h-5 text-white" fill="currentColor" />
          </div>
          <span className="text-xl font-display font-bold tracking-tight text-white group-hover:text-glow transition-all">
            And<span className="text-andtube-glossy">tube</span>
          </span>
        </div>
      </div>

      <div className="flex-1 max-w-2xl mx-8 hidden md:flex">
        <div className={`flex items-center w-full bg-zinc-900/50 border rounded-full overflow-hidden transition-all duration-300 ${isFocused ? 'border-andtube-glossy/50 shadow-[0_0_15px_rgba(199,92,108,0.2)]' : 'border-zinc-700/50 hover:border-zinc-600'}`}>
          <div className="pl-4 pr-2 text-zinc-400">
            <Search className="w-4 h-4" />
          </div>
          <input 
            type="text" 
            placeholder="Search videos, channels..." 
            className="flex-1 bg-transparent border-none outline-none py-2 px-2 text-sm text-zinc-100 placeholder:text-zinc-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors">
          <Search className="w-5 h-5 text-zinc-300" />
        </button>
        <button className="p-2 hover:bg-white/10 rounded-full transition-colors relative">
          <Bell className="w-5 h-5 text-zinc-300" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-andtube-glossy rounded-full"></span>
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-andtube-velvet to-andtube-blush border border-white/20 ml-2 shadow-[0_0_10px_rgba(230,164,164,0.2)]"></div>
      </div>
    </nav>
  );
}
