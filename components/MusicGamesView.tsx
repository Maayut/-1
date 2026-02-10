
import React, { useState } from 'react';
import { 
  ChevronLeft, Dices, Trophy, Users, QrCode, 
  Gamepad2, Star, Timer, Zap, Sparkles, MessageCircle
} from 'lucide-react';

interface Props {
  onClose: () => void;
}

const GAME_MODES = [
  {
    id: 'guess',
    name: '猜歌达人',
    description: '听前奏抢答歌名，看谁才是云村中华小曲库。',
    icon: <Timer className="text-blue-400" />,
    players: '4-8人',
    difficulty: '⭐⭐⭐'
  },
  {
    id: 'solitaire',
    name: '歌词接龙',
    description: '根据末尾字接下一句，挑战你的歌词词汇量。',
    icon: <Zap className="text-yellow-400" />,
    players: '2-12人',
    difficulty: '⭐⭐⭐⭐'
  },
  {
    id: 'battle',
    name: '节奏对决',
    description: '跟随旋律点击手机按键，极致手速与节奏感的比拼。',
    icon: <Sparkles className="text-purple-400" />,
    players: '1v1 PK',
    difficulty: '⭐⭐⭐⭐⭐'
  }
];

const MusicGamesView: React.FC<Props> = ({ onClose }) => {
  const [selectedGame, setSelectedGame] = useState(GAME_MODES[0].id);

  return (
    <div className="fixed inset-0 z-[2000] bg-[#050b1a] text-white flex flex-col overflow-hidden animate-in fade-in zoom-in duration-500">
      {/* Cyberpunk Blue Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#1e3a8a33,transparent_70%)]" />
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full" />
        
        {/* Animated Grid lines */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>

      {/* Top Header */}
      <header className="relative z-10 h-32 px-12 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <button 
            onClick={onClose}
            className="p-4 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-all active:scale-90"
          >
            <ChevronLeft size={32} />
          </button>
          <div>
            <h1 className="text-4xl font-black tracking-tight">音乐桌游大厅</h1>
            <p className="text-blue-400/60 font-black uppercase tracking-widest text-sm">MUSIC BOARD GAME LOBBY</p>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-3 bg-blue-500/10 border border-blue-500/20 px-6 py-2 rounded-2xl">
            <Trophy size={20} className="text-yellow-400" />
            <span className="font-black text-white">S3 赛季火热进行中</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/5 px-4 py-2 rounded-2xl border border-white/10">
            <Users size={16} className="text-blue-400" />
            <span className="font-bold">2,108 正在游戏中</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex px-12 gap-12 pb-12">
        {/* Left: Game Selection */}
        <div className="w-2/3 flex flex-col space-y-8">
          <h2 className="text-2xl font-black text-white/40 uppercase tracking-[0.3em]">选择游戏模式</h2>
          <div className="grid grid-cols-1 gap-6">
            {GAME_MODES.map((game) => {
              const isSelected = selectedGame === game.id;
              return (
                <div 
                  key={game.id}
                  onClick={() => setSelectedGame(game.id)}
                  className={`
                    group relative p-8 rounded-[2.5rem] border-2 transition-all duration-500 cursor-pointer
                    ${isSelected ? 'bg-blue-600/10 border-blue-500 shadow-[0_0_50px_rgba(59,130,246,0.2)] scale-[1.02]' : 'bg-white/5 border-transparent hover:bg-white/10'}
                  `}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-6">
                      <div className={`p-5 rounded-[1.5rem] ${isSelected ? 'bg-blue-500 shadow-lg' : 'bg-white/10'}`}>
                        {/* Use React.cloneElement with any props to avoid TypeScript error on 'size' prop for Lucide icons */}
                        {React.cloneElement(game.icon as React.ReactElement<any>, { size: 40, className: isSelected ? 'text-white' : '' })}
                      </div>
                      <div>
                        <h3 className="text-4xl font-black mb-2">{game.name}</h3>
                        <p className={`text-xl font-medium ${isSelected ? 'text-blue-200' : 'text-zinc-500'}`}>{game.description}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                      <span className="bg-white/5 px-4 py-1.5 rounded-full text-sm font-black border border-white/10">{game.players}</span>
                      <span className="text-sm font-bold text-zinc-500 tracking-widest">{game.difficulty}</span>
                    </div>
                  </div>
                  
                  {isSelected && (
                    <div className="mt-8 flex space-x-4 animate-in slide-in-from-bottom-4 duration-500">
                      <button className="flex-1 py-5 bg-white text-black font-black text-xl rounded-2xl hover:scale-105 active:scale-95 transition shadow-xl">
                        进入路人房
                      </button>
                      <button className="flex-1 py-5 bg-blue-500 text-white font-black text-xl rounded-2xl hover:scale-105 active:scale-95 transition shadow-xl shadow-blue-500/30">
                        邀请好友 PK
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Social & Entry */}
        <div className="w-1/3 flex flex-col gap-8">
           {/* QR Section */}
           <div className="bg-[#0e1628] rounded-[3rem] p-10 border border-white/5 flex flex-col items-center text-center">
              <div className="bg-white p-6 rounded-[2.5rem] mb-8 shadow-[0_0_40px_rgba(255,255,255,0.1)] group hover:scale-105 transition-transform duration-500">
                <QrCode size={220} color="black" />
              </div>
              <h3 className="text-3xl font-black mb-4">扫码成为指挥官</h3>
              <p className="text-zinc-500 text-lg mb-8 px-4">使用网易云音乐 App 扫码，手机即刻变身游戏按键与抢答器。</p>
              
              <div className="w-full flex items-center justify-center space-x-2 text-blue-400">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping" />
                <span className="font-black tracking-widest text-sm uppercase">Waiting for mobile connect...</span>
              </div>
           </div>

           {/* Online Players / Leaderboard Peek */}
           <div className="flex-1 bg-white/5 rounded-[3rem] border border-white/5 p-8 flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-black uppercase tracking-widest text-zinc-400">本周村里大神</h3>
                <Trophy size={20} className="text-yellow-500" />
              </div>
              <div className="space-y-6 flex-1 overflow-y-auto pr-2 scrollbar-hide">
                 {[1, 2, 3, 4].map(i => (
                   <div key={i} className="flex items-center justify-between group">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-blue-500 transition">
                          <img src={`https://picsum.photos/id/${200+i}/50/50`} alt="Avatar" />
                        </div>
                        <div>
                          <p className="font-bold">云村玩家_{100+i}</p>
                          <p className="text-xs text-zinc-500 font-medium">段位：音乐巨匠</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-black text-blue-400">{2400 - i*150}</p>
                        <p className="text-[10px] font-bold text-zinc-600 uppercase">Points</p>
                      </div>
                   </div>
                 ))}
              </div>
              <button className="mt-6 w-full py-4 bg-white/5 rounded-2xl font-bold border border-white/5 hover:bg-white/10 transition">
                查看完整排行榜
              </button>
           </div>
        </div>
      </div>

      {/* Background Icon Decorations */}
      <div className="absolute -bottom-20 -left-20 opacity-[0.03] pointer-events-none">
        <Gamepad2 size={600} />
      </div>
      <div className="absolute -top-20 -right-20 opacity-[0.03] rotate-12 pointer-events-none">
        <Dices size={500} />
      </div>
    </div>
  );
};

export default MusicGamesView;
