
import React from 'react';

const CATEGORIES = ['推荐', '精品', '学习', '午休', '下午茶', '放松', '安静', '夜晚', '清晨', '影视原声', '综艺'];

const PLAYLISTS = [
  { id: 1, title: '2022全网爆火流行歌曲推荐', count: '2030万', img: 'https://picsum.photos/id/201/300/400' },
  { id: 2, title: '哼一曲歌谣, 送别年少的你', count: '785万', img: 'https://picsum.photos/id/202/300/400' },
  { id: 3, title: '拢着一颗真心, 像初雪一样靠...', count: '429万', img: 'https://picsum.photos/id/203/300/400' },
  { id: 4, title: '《云村热歌》评论100w+', count: '484万', img: 'https://picsum.photos/id/204/300/400', badge: '100w+' },
  { id: 5, title: '做一个可爱的人, 不烦世事...', count: '719万', img: 'https://picsum.photos/id/205/300/400' },
  { id: 6, title: '又拽又燃, 走路带风那种!', count: '464万', img: 'https://picsum.photos/id/206/300/400' }
];

const PlaylistSquareView: React.FC = () => {
  return (
    <div className="w-full h-full p-12 pt-32 overflow-hidden flex flex-col bg-black">
      {/* Category Header matching image */}
      <div className="flex items-center space-x-4 mb-12 overflow-x-auto pb-4 scrollbar-hide">
        {CATEGORIES.map((cat, i) => (
          <button 
            key={cat} 
            className={`px-6 py-2 rounded-full text-xl whitespace-nowrap transition-all ${i === 0 ? 'bg-white text-black font-bold scale-110' : 'text-zinc-500 hover:text-white'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid matching image */}
      <div className="grid grid-cols-6 gap-6 flex-1 overflow-y-auto pr-4">
        {PLAYLISTS.map((pl) => (
          <div key={pl.id} className="group relative flex flex-col space-y-4 cursor-pointer">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden border border-white/5 group-hover:scale-105 transition-transform duration-300">
               <img src={pl.img} className="w-full h-full object-cover" alt={pl.title} />
               <div className="absolute top-3 right-3 flex items-center space-x-1 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-full text-[10px] font-bold">
                  <span className="text-white/80">▶ {pl.count}</span>
               </div>
               {pl.badge && (
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-lg border border-white/20 px-3 py-1 rounded-xl text-xs font-bold">
                    {pl.badge}
                 </div>
               )}
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60" />
            </div>
            <p className="text-lg font-medium text-zinc-300 line-clamp-2 leading-snug group-hover:text-white transition-colors">
              {pl.title}
            </p>
          </div>
        ))}
        {/* Fill row 2 */}
        {PLAYLISTS.map((pl) => (
          <div key={`2-${pl.id}`} className="group relative flex flex-col space-y-4 cursor-pointer opacity-80">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden border border-white/5">
               <img src={pl.img} className="w-full h-full object-cover grayscale" alt={pl.title} />
            </div>
            <p className="text-lg font-medium text-zinc-500 line-clamp-2">{pl.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlaylistSquareView;
