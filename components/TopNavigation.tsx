
import React from 'react';
import { NavigationTab } from '../types';
import { Search, User, Compass, Music, BarChart3, CloudMoon, Gamepad2 } from 'lucide-react';

interface Props {
  activeTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
}

const TABS: { id: NavigationTab; label: string; icon: any }[] = [
  { id: 'Search', label: '搜索', icon: Search },
  { id: 'My', label: '我的', icon: User },
  { id: 'Discover', label: '发现', icon: Compass },
  { id: 'Playlist', label: '歌单广场', icon: Music },
  { id: 'Ranking', label: '排行榜', icon: BarChart3 },
  { id: 'Atmosphere', label: '氛围电台', icon: CloudMoon },
  { id: 'Entertainment', label: '互动娱乐', icon: Gamepad2 },
];

const TopNavigation: React.FC<Props> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="h-24 px-12 flex items-center justify-between z-[100] bg-gradient-to-b from-black/80 to-transparent fixed top-0 left-0 right-0">
      <div className="flex items-center">
        {/* Logo Group */}
        <div className="flex items-center space-x-6 flex-shrink-0 mr-12">
          <span className="text-3xl font-black italic tracking-tighter text-white/90">GITV</span>
          <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-white/5">
            <div className="w-2.5 h-2.5 bg-[#e03e3e] rounded-full shadow-[0_0_8px_#e03e3e]" />
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white/10 backdrop-blur-xl px-6 py-2.5 rounded-full flex items-center space-x-4 border border-white/10 w-72 hover:bg-white/20 transition-all cursor-pointer group flex-shrink-0">
          <Search size={20} className="text-zinc-400 group-hover:text-white transition-colors" />
          <span className="text-zinc-400 font-medium text-lg group-hover:text-white transition-colors">搜索</span>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        {TABS.slice(1).map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                relative px-6 py-2 transition-all duration-300 text-2xl font-medium whitespace-nowrap
                ${isActive ? 'text-white' : 'text-zinc-500 hover:text-white'}
              `}
            >
              <span>{tab.label}</span>
              {isActive && (
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-1 bg-[#e03e3e] rounded-full shadow-[0_0_10px_#e03e3e]" />
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center">
        <div className="w-12 h-12 rounded-full border-2 border-white/20 overflow-hidden hover:scale-110 transition cursor-pointer shadow-lg">
          <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" alt="User" />
        </div>
      </div>
    </nav>
  );
};

export default TopNavigation;
