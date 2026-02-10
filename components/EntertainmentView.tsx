
import React from 'react';
import { Mic2, Dices, Users, QrCode, Sparkles, Gamepad2, VolumeX, Monitor } from 'lucide-react';

interface Props {
  onEnterKaraoke: () => void;
  onEnterGames: () => void;
}

const EntertainmentView: React.FC<Props> = ({ onEnterKaraoke, onEnterGames }) => {
  return (
    <div className="flex flex-col w-full h-full px-12 pt-32 pb-12 overflow-hidden bg-black">
      {/* Header Section */}
      <div className="mb-10 flex justify-between items-end">
        <div className="space-y-1">
          <h1 className="text-6xl font-black text-white">娱乐中心</h1>
          <p className="text-zinc-500 text-xl font-medium">大屏社交 · 极致互动 · 手机即手柄</p>
        </div>
        <div className="flex items-center space-x-3 bg-[#121212] px-6 py-3 rounded-2xl border border-white/5 shadow-xl">
          <div className="w-2 h-2 bg-[#e03e3e] rounded-full animate-pulse shadow-[0_0_8px_#e03e3e]" />
          <span className="font-bold text-zinc-400">当前在线: <span className="text-white">1,429</span> 村民</span>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-2 gap-10">
        {/* Karaoke Card */}
        <div 
          onClick={onEnterKaraoke}
          className="group relative bg-[#121212] rounded-[3.5rem] p-12 overflow-hidden border border-white/5 hover:border-[#e03e3e]/40 transition-all duration-700 cursor-pointer shadow-2xl flex flex-col"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#e03e3e]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-10">
              <div className="p-6 bg-[#e03e3e] rounded-[2rem] shadow-2xl shadow-[#e03e3e]/40 group-hover:scale-110 transition-transform duration-500">
                <Mic2 size={56} className="text-white" />
              </div>
              <div className="flex flex-col items-end space-y-3">
                <div className="flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-md">
                   <VolumeX size={16} className="text-[#e03e3e]" />
                   <span className="text-sm font-black text-white/80">实时消音算法</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-md">
                   <Monitor size={16} className="text-blue-400" />
                   <span className="text-sm font-black text-white/80">巨幕沉浸歌词</span>
                </div>
              </div>
            </div>

            <div className="relative">
               <h2 className="text-7xl font-black mb-6 text-white tracking-tighter">云端K歌房</h2>
            </div>

            <p className="text-2xl text-zinc-400 mb-12 max-w-lg leading-relaxed font-medium">
              搭载 AI 实时消音技术，瞬时提取人声并移除。将任意 MV 转化为专业伴奏，配合高保真音效算法，开启家庭大屏练歌房。
            </p>

            <div className="mt-auto bg-[#1a1a1a] p-8 rounded-[3rem] border border-white/5 group-hover:bg-white/5 transition-colors flex items-center space-x-8">
              <div className="bg-white p-3 rounded-2xl shadow-2xl">
                <QrCode size={100} color="black" />
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Sparkles size={24} className="text-yellow-400" />
                  <p className="font-black text-3xl text-white">扫码点歌</p>
                </div>
                <p className="text-zinc-500 text-xl font-medium">手机即是麦克风，支持多人切歌与互动</p>
              </div>
            </div>
          </div>

          <div className="absolute -top-32 -right-32 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-700 pointer-events-none">
            <Mic2 size={500} className="text-white" />
          </div>
        </div>

        {/* Music Games Card */}
        <div 
          onClick={onEnterGames}
          className="group relative bg-[#121212] rounded-[3.5rem] p-12 overflow-hidden border border-white/5 hover:border-blue-500/40 transition-all duration-700 cursor-pointer shadow-2xl flex flex-col"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-10">
              <div className="p-6 bg-blue-500 rounded-[2rem] shadow-2xl shadow-blue-500/40 group-hover:scale-110 transition-transform duration-500">
                <Dices size={56} className="text-white" />
              </div>
              <div className="flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-md">
                 <Users size={16} className="text-blue-400" />
                 <span className="text-sm font-black text-white/80">多人同步竞技</span>
              </div>
            </div>

            <h2 className="text-7xl font-black mb-6 text-white tracking-tighter">音乐桌游</h2>
            <p className="text-2xl text-zinc-400 mb-12 max-w-lg leading-relaxed font-medium">
              集合《猜歌达人》、《歌词接龙》等多种竞技玩法。支持手机实时抢答，打造聚会气氛组担当，与全网村民在线 PK。
            </p>

            <div className="mt-auto grid grid-cols-2 gap-8">
              <div className="bg-[#1a1a1a] p-10 rounded-[3rem] border border-white/5 hover:bg-white/10 transition-all flex flex-col items-center justify-center space-y-4 group/btn">
                <p className="font-black text-2xl text-white">路人房模式</p>
              </div>
              <div className="bg-[#1a1a1a] p-10 rounded-[3rem] border border-white/5 hover:bg-white/10 transition-all flex flex-col items-center justify-center space-y-4 group/btn">
                <p className="font-black text-2xl text-white">好友 PK 模式</p>
              </div>
            </div>
          </div>

          <div className="absolute -top-32 -right-32 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-700 pointer-events-none">
            <Gamepad2 size={500} className="text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EntertainmentView;
