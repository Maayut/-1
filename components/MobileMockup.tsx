
import React, { useState } from 'react';
import { X, Music, Smile, ListMusic, UserPlus, Heart, Play } from 'lucide-react';

interface Props {
  onClose: () => void;
}

const MobileMockup: React.FC<Props> = ({ onClose }) => {
  const [view, setView] = useState<'join' | 'control'>('join');

  return (
    <div className="w-[320px] h-[640px] bg-black rounded-[3rem] border-[8px] border-zinc-800 shadow-2xl relative overflow-hidden flex flex-col font-sans">
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-zinc-800 rounded-b-2xl z-50" />
      
      {view === 'join' ? (
        <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-8 bg-gradient-to-b from-[#e03e3e]/20 to-black">
          <div className="w-20 h-20 bg-[#e03e3e] rounded-3xl flex items-center justify-center shadow-2xl shadow-[#e03e3e]/40">
            <Music size={40} color="white" />
          </div>
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-white">加入 TV 派对</h2>
            <p className="text-zinc-400 text-sm">正在连接客厅的 NetEase TV...</p>
          </div>
          <button 
            onClick={() => setView('control')}
            className="w-full py-4 bg-[#e03e3e] rounded-2xl text-white font-bold text-lg active:scale-95 transition shadow-lg shadow-[#e03e3e]/30 flex items-center justify-center space-x-2"
          >
            <UserPlus size={20} />
            <span>进入房间</span>
          </button>
        </div>
      ) : (
        <div className="flex-1 flex flex-col bg-[#121212] text-white">
          <div className="px-6 pt-12 pb-6 border-b border-white/5">
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm font-bold text-[#e03e3e] flex items-center">
                <div className="w-2 h-2 bg-[#e03e3e] rounded-full mr-2 animate-pulse" />
                已加入: 乐迷派对房
              </span>
              <button onClick={() => setView('join')} className="text-zinc-500"><X size={20} /></button>
            </div>
            <div className="flex items-center space-x-4">
               <img src="https://picsum.photos/id/101/100/100" className="w-16 h-16 rounded-xl object-cover" alt="cover" />
               <div className="flex-1 min-w-0">
                 <p className="font-bold truncate">海德薇变奏曲</p>
                 <p className="text-zinc-500 text-xs truncate">John Williams</p>
               </div>
               <Play size={24} className="text-[#e03e3e]" />
            </div>
          </div>

          <div className="flex-1 p-6 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">派对控制</p>
              <div className="grid grid-cols-2 gap-3">
                <button className="bg-white/5 hover:bg-white/10 p-4 rounded-2xl flex flex-col items-center space-y-2 border border-white/5">
                  <ListMusic className="text-[#e03e3e]" />
                  <span className="text-xs font-bold">点歌台</span>
                </button>
                <button className="bg-white/5 hover:bg-white/10 p-4 rounded-2xl flex flex-col items-center space-y-2 border border-white/5">
                  <Smile className="text-yellow-400" />
                  <span className="text-xs font-bold">弹幕表情</span>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Emoji Blast</p>
              <div className="flex justify-between">
                {['🔥', '❤️', '👏', '⚡', '✨'].map(e => (
                   <button key={e} className="w-10 h-10 bg-white/5 rounded-full text-lg hover:scale-125 transition active:bg-[#e03e3e]">{e}</button>
                ))}
              </div>
            </div>

            <div className="bg-[#e03e3e] p-6 rounded-3xl relative overflow-hidden group">
               <div className="relative z-10">
                 <h4 className="font-black text-xl mb-1">插队点歌权限</h4>
                 <p className="text-white/70 text-xs">当前房间你拥有 3 次插队机会</p>
               </div>
               <Heart size={80} className="absolute -bottom-4 -right-4 opacity-10 group-hover:scale-110 transition duration-500" />
            </div>
          </div>
          
          <div className="h-1 bg-zinc-800 w-1/3 self-center rounded-full mb-2" />
        </div>
      )}
    </div>
  );
};

export default MobileMockup;
