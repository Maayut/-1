
import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

const RANKS = [
  { id: 'rising', title: '飙升榜', updated: '刚刚更新', items: ['也许是爱情 - 李荣浩', '表示 - RXNIN', '银河快递 - 银河快递'], color: 'from-blue-900/40' },
  { id: 'new', title: '新歌榜', updated: '刚刚更新', items: ['梦里花 - 苏星婕', '123 - SSR/ljz329', '失语者 - 刘大拿'], color: 'from-zinc-900/40' },
  { id: 'hot', title: '热歌榜', updated: '刚刚更新', items: ['若把你 - Kirsty刘瑾睿', '在你的身边 - 盛哲', '把回忆拼好给你 - 王贰浪'], color: 'from-purple-900/40' },
  { id: 'original', title: '原创榜', updated: '每周四更新', items: ['生日快乐 - 房东的猫', '乌云 - YOUNG', '吉米周(JimmyC... - Udigg'], color: 'from-teal-900/40' }
];

const RankingView: React.FC = () => {
  return (
    <div className="w-full h-full p-12 pt-32 overflow-hidden flex flex-col bg-black">
      <div className="grid grid-cols-2 gap-8 mb-12">
        {RANKS.map((rank) => (
          <div key={rank.id} className={`bg-gradient-to-br ${rank.color} to-[#1a1a1a] p-8 rounded-[2rem] border border-white/5 hover:border-white/20 transition-all cursor-pointer group`}>
            <div className="flex items-start justify-between mb-8">
               <div className="flex items-center space-x-6">
                  <div className="w-24 h-24 bg-white/10 rounded-2xl flex items-center justify-center font-black text-2xl group-hover:scale-110 transition-transform">
                     {rank.title.substring(0, 1)}榜
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold mb-1">{rank.title}</h3>
                    <p className="text-zinc-500 text-sm font-medium uppercase tracking-widest">{rank.updated}</p>
                  </div>
               </div>
            </div>
            
            <div className="space-y-4">
              {rank.items.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-xl">
                   <div className="flex items-center space-x-4">
                      <span className={`font-black w-6 ${i === 0 ? 'text-[#e03e3e]' : 'text-zinc-400'}`}>{i + 1}</span>
                      <span className="text-zinc-300 group-hover:text-white transition-colors">{item}</span>
                   </div>
                   <div className="text-[10px] font-bold">
                      {i === 0 ? <span className="text-green-400">新</span> : i === 1 ? <ArrowUpRight size={14} className="text-[#e03e3e]" /> : <Minus size={14} className="text-zinc-600" />}
                   </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div>
        <h4 className="text-white/60 font-bold mb-6 uppercase tracking-widest text-sm">曲风榜</h4>
        <div className="flex space-x-6 overflow-x-auto pb-4 scrollbar-hide">
           {['摇滚', '说唱', '电音', '古风', 'ACG'].map(style => (
             <div key={style} className="flex-shrink-0 w-48 h-24 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-center font-bold text-zinc-400 hover:text-white transition cursor-pointer">
                {style}
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default RankingView;
