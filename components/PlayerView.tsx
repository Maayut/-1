
import React, { useState, useEffect } from 'react';
import { Song, PlayerMode } from '../types';
import { 
  Play, Pause, SkipBack, SkipForward, Heart, 
  ChevronDown, Search, MessageSquare, 
  Monitor, MessageCircle, Sparkles, Mic2 
} from 'lucide-react';

interface Props {
  song: Song;
  onClose: () => void;
}

const DANMAKU_POOL = [
  "网易云音乐 TV 版真的太强了！",
  "这黑胶唱片质感无敌",
  "杜比全景声真的不一样",
  "YYDS!",
  "氛围感拉满",
  "这首我也喜欢",
  "太好听了呜呜呜",
  "这个交互绝了",
  "屏幕适配满分",
  "听歌还是大屏爽",
  "在你的身边 - 盛哲",
  "这首歌陪我度过了很多夜晚",
  "终于出 TV 版了，好感动",
  "背景这个动态效果太丝滑了"
];

const PlayerView: React.FC<Props> = ({ song, onClose }) => {
  const [mode, setMode] = useState<PlayerMode>('Vinyl');
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(18);
  const [currentLyricIndex, setCurrentLyricIndex] = useState(1);
  const [isDolbyOn, setIsDolbyOn] = useState(true);
  const [showDanmaku, setShowDanmaku] = useState(false);
  const [showQualityBadge, setShowQualityBadge] = useState(true);
  const [danmakus, setDanmakus] = useState<{ id: number; text: string; top: number; delay: number; opacity: number; scale: number }[]>([]);

  useEffect(() => {
    const badgeTimer = setTimeout(() => setShowQualityBadge(false), 3000);
    return () => clearTimeout(badgeTimer);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setProgress(p => {
        const next = p + 0.1;
        return next > 100 ? 0 : next;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  // Generate danmakus in the designated safe zone (very top area to avoid UI overlap)
  useEffect(() => {
    if (!showDanmaku) {
      setDanmakus([]);
      return;
    }

    const interval = setInterval(() => {
      const newDanmaku = {
        id: Date.now(),
        text: DANMAKU_POOL[Math.floor(Math.random() * DANMAKU_POOL.length)],
        top: 2 + Math.random() * 8, // Very tight safe zone: top 2% to 10%
        delay: Math.random() * 1,
        opacity: 0.4 + Math.random() * 0.5, // Semi-transparent for bubble feel
        scale: 0.9 + Math.random() * 0.2
      };
      setDanmakus(prev => [...prev.slice(-10), newDanmaku]);
    }, 1800);

    return () => clearInterval(interval);
  }, [showDanmaku]);

  const cycleMode = () => {
    if (mode === 'Vinyl') setMode('MV');
    else if (mode === 'MV') setMode('Wallpaper');
    else setMode('Vinyl');
  };

  const isMinimal = mode === 'Wallpaper';

  const renderContent = () => {
    switch (mode) {
      case 'Vinyl':
        return (
          <div className="absolute inset-0 flex items-center justify-center">
            <div 
              className="absolute w-[1200px] h-[1200px] rounded-full transition-all duration-[3000ms] opacity-60"
              style={{ backgroundColor: song.color, filter: 'blur(40px)' }}
            />
            
            <div className="relative flex items-center justify-between w-full max-w-[1500px] px-24 z-10">
              <div className="relative w-[560px] h-[560px] flex items-center justify-center">
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
                  <div className="w-4 h-4 bg-white rounded-full border-2 border-zinc-400" />
                  <div 
                    className={`w-1.5 h-48 bg-white/90 rounded-full origin-top transition-transform duration-1000 mt-2 ${isPlaying ? 'rotate-[28deg]' : 'rotate-0'}`}
                    style={{ clipPath: 'polygon(0% 0%, 100% 0%, 80% 100%, 20% 100%)' }}
                  >
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-10 bg-zinc-300 rounded-sm" />
                  </div>
                </div>
                <div className="absolute w-[520px] h-[520px] bg-[#0c0c0c] rounded-full border-[10px] border-[#1a1a1a] shadow-2xl overflow-hidden vinyl-spin">
                  <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle,transparent_40%,rgba(255,255,255,0.05)_41%,transparent_42%)] bg-[length:12px_12px]" />
                </div>
                <div className="relative w-80 h-80 rounded-full overflow-hidden z-10 vinyl-spin border-4 border-black/30">
                  <img src={song.cover} className="w-full h-full object-cover scale-110" alt="Album" />
                </div>
              </div>

              <div className="w-[45%] space-y-16">
                <div className="space-y-4">
                  <div className="flex items-baseline space-x-4">
                    <h1 className="text-6xl font-black text-white">{song.title}</h1>
                    <span className="bg-[#e03e3e] px-3 py-1 rounded text-[10px] text-white font-black border border-white/10 uppercase shadow-[0_0_15px_rgba(224,62,62,0.4)]">Master Quality</span>
                  </div>
                  <p className="text-3xl text-zinc-400 font-medium">{song.artist}</p>
                </div>

                <div className="h-[320px] flex flex-col justify-center space-y-10">
                  {song.lyrics.slice(0, 4).map((l, i) => (
                    <p key={i} className={`text-4xl transition-all duration-700 ${i === currentLyricIndex ? 'text-white font-bold scale-110 opacity-100' : 'text-white/20'}`}>
                      {l}
                    </p>
                  ))}
                </div>
              </div>

              <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col items-center space-y-6">
                <div className="w-10 h-44 bg-white/10 rounded-2xl relative overflow-hidden flex flex-col justify-end p-1.5 border border-white/5">
                  <div className="w-full bg-[#e03e3e]/60 rounded-xl animate-pulse" style={{ height: '45%' }} />
                </div>
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/5 cursor-pointer hover:bg-white/20">
                  <Search size={24} className="text-zinc-300" />
                </div>
              </div>
            </div>
          </div>
        );
      case 'MV':
        return (
          <div className="absolute inset-0 bg-black">
            <img src={song.mvUrl} className="w-full h-full object-cover" alt="MV" />
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute bottom-48 w-full text-center px-40">
              <p className="text-6xl font-black drop-shadow-2xl">{song.lyrics[currentLyricIndex]}</p>
            </div>
          </div>
        );
      case 'Wallpaper':
        return (
          <div className="absolute inset-0 bg-[#0a0a0a] flex items-center justify-center">
             <img src={song.mvUrl} className="w-full h-full object-cover opacity-50 blur-2xl scale-125" alt="Wallpaper" />
             <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
             <div className="relative text-center">
                <h1 className="text-[120px] font-black text-white/40 uppercase tracking-[0.2em] select-none">
                  {song.title}
                </h1>
             </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] bg-[#0a0a0a] text-white flex flex-col overflow-hidden transition-all duration-700">
      {/* Seamless Transition Quality Badge */}
      <div className={`absolute top-24 left-1/2 -translate-x-1/2 z-[3000] transition-all duration-1000 ${showQualityBadge ? 'opacity-100 -translate-y-0' : 'opacity-0 -translate-y-8'}`}>
         <div className="bg-white/10 backdrop-blur-3xl border border-white/10 px-8 py-3 rounded-full flex items-center space-x-3">
            <Sparkles size={16} className="text-[#e03e3e]" />
            <span className="text-sm font-black text-white italic uppercase tracking-widest">已升级至标准极高音质</span>
         </div>
      </div>

      {/* Danmaku Layer - High Safe Zone */}
      {showDanmaku && (
        <div className="absolute inset-0 z-[2000] pointer-events-none overflow-hidden">
          {danmakus.map(d => (
            <div 
              key={d.id}
              className="absolute right-0 whitespace-nowrap bg-white/10 backdrop-blur-2xl px-10 py-4 rounded-full border border-white/20 text-xl font-bold text-white shadow-[0_15px_40px_-10px_rgba(0,0,0,0.6)] animate-danmaku"
              style={{ 
                top: `${d.top}%`, 
                animationDelay: `${d.delay}s`,
                opacity: d.opacity,
                transform: `scale(${d.scale})`,
                boxShadow: `inset 0 0 20px rgba(255,255,255,0.05), 0 10px 30px rgba(0,0,0,0.4)`
              }}
            >
              {d.text}
            </div>
          ))}
        </div>
      )}

      {/* Styles for danmaku animation */}
      <style>{`
        @keyframes danmaku {
          from { transform: translateX(100%) scale(1); }
          to { transform: translateX(-150vw) scale(1); }
        }
        .animate-danmaku {
          animation: danmaku 16s linear forwards;
        }
      `}</style>

      <button 
        onClick={onClose}
        className={`absolute top-12 left-12 p-3 bg-white/5 backdrop-blur-md rounded-full border border-white/10 hover:bg-white/20 transition-all z-[1100] ${isMinimal ? 'opacity-30 hover:opacity-100' : 'opacity-100'}`}
      >
        <ChevronDown size={32} />
      </button>

      {isMinimal && (
        <button 
          onClick={cycleMode}
          className="absolute top-12 right-12 p-3 bg-white/5 backdrop-blur-md rounded-full border border-white/10 hover:bg-white/20 transition-all z-[1100] opacity-30 hover:opacity-100"
        >
          <Monitor size={32} />
        </button>
      )}

      <div className="flex-1 relative z-10">
        {renderContent()}
      </div>

      <div className={`relative px-12 pb-12 z-20 transition-all duration-500 ${isMinimal ? 'opacity-60' : 'opacity-100'}`}>
        <div className="flex items-center space-x-4 mb-6">
          <span className="text-[10px] text-zinc-500 font-bold font-mono">00:18</span>
          <div className="flex-1 h-[2px] bg-white/10 rounded-full relative">
            <div className="absolute left-0 top-0 h-full bg-[#e03e3e] rounded-full transition-all duration-300 shadow-[0_0_10px_#e03e3e]" style={{ width: `${progress}%` }} />
            <div className={`absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full shadow-[0_0_10px_white] transition-opacity ${isMinimal ? 'opacity-0' : 'opacity-100'}`} style={{ left: `${progress}%` }} />
          </div>
          <span className="text-[10px] text-zinc-500 font-bold font-mono">{song.duration}</span>
        </div>

        {!isMinimal && (
          <div className="grid grid-cols-3 items-center">
            {/* Left: Heart & Dolby Atmos Switch */}
            <div className="flex items-center space-x-10 text-zinc-400">
              <Heart size={28} className="hover:text-white transition cursor-pointer" />
              <button 
                onClick={() => setIsDolbyOn(!isDolbyOn)}
                className={`flex items-center space-x-4 px-4 py-2 rounded-full border transition-all ${isDolbyOn ? 'border-[#e03e3e]/50 bg-[#e03e3e]/10' : 'border-white/10 bg-white/5'}`}
              >
                <span className={`text-[10px] font-black uppercase tracking-tighter ${isDolbyOn ? 'text-white' : 'text-zinc-500'}`}>Dolby</span>
                <div className={`w-1.5 h-1.5 rounded-full transition-shadow ${isDolbyOn ? 'bg-[#e03e3e] shadow-[0_0_8px_#e03e3e]' : 'bg-zinc-600'}`} />
                <span className={`text-xs font-black ${isDolbyOn ? 'text-[#e03e3e]' : 'text-zinc-500'}`}>杜比全景声</span>
              </button>
            </div>

            {/* Center: Playback Controls + Danmaku Button */}
            <div className="flex items-center justify-center space-x-12">
              <button 
                onClick={() => setShowDanmaku(!showDanmaku)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full border transition-all ${showDanmaku ? 'bg-white text-black border-white' : 'bg-white/5 text-zinc-400 border-white/10'}`}
              >
                <MessageCircle size={20} fill={showDanmaku ? "black" : "none"} />
                <span className="text-sm font-black uppercase tracking-widest">弹幕</span>
              </button>

              <div className="flex items-center space-x-16">
                <button className="text-zinc-400 hover:text-white transition"><SkipBack size={36} fill="currentColor" /></button>
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-white text-black p-5 rounded-full hover:scale-110 transition active:scale-90 shadow-2xl"
                >
                  {isPlaying ? <Pause fill="black" size={32} /> : <Play fill="black" size={32} className="ml-1" />}
                </button>
                <button className="text-zinc-400 hover:text-white transition"><SkipForward size={36} fill="currentColor" /></button>
              </div>
            </div>

            {/* Right: AI, Lyrics, K-Room & Mode Switch */}
            <div className="flex items-center justify-end space-x-8 text-zinc-400">
              {/* Added: Karaoke Room Entry Button per annotations */}
              <button className="flex items-center space-x-2 group p-2 rounded-full hover:bg-white/5 transition-colors">
                <div className="bg-[#e03e3e] p-2 rounded-lg shadow-lg group-hover:scale-110 transition-transform">
                  <Mic2 size={18} className="text-white" />
                </div>
                <span className="text-xs font-black uppercase tracking-widest group-hover:text-white transition">K歌房</span>
              </button>

              <button className="flex items-center space-x-3 group">
                <Sparkles size={24} className="group-hover:text-white transition text-zinc-500" />
                <span className="text-xs font-black uppercase tracking-widest group-hover:text-white transition">AI 绘听</span>
              </button>
              
              <button className="flex items-center space-x-3 group">
                <MessageSquare size={24} className="group-hover:text-white transition" />
                <span className="text-xs font-black uppercase tracking-widest group-hover:text-white transition">词</span>
              </button>
              
              <button 
                onClick={cycleMode}
                className="bg-white/5 hover:bg-white/10 px-6 py-3 rounded-full border border-white/10 flex items-center space-x-3 transition-all active:scale-95"
              >
                <Monitor size={20} className="text-[#e03e3e]" />
                <span className="text-sm font-black text-white">播放器样式</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlayerView;
