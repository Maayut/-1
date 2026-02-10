
import React, { useState, useEffect, useRef } from 'react';
import { MOCK_SONGS } from '../constants';
import { Song } from '../types';
import { 
  Play, Radio, Music2, QrCode, Heart, MessageSquare, 
  Share2, Plus, ChevronDown, FolderPlus, CheckCircle2,
  Activity, Sparkles
} from 'lucide-react';

interface Props {
  onSelectSong: (song: Song) => void;
  onOpenParty: () => void;
}

const DiscoveryView: React.FC<Props> = ({ onSelectSong, onOpenParty }) => {
  const [focusedSong, setFocusedSong] = useState<Song>(MOCK_SONGS[0]);
  const [heroSong, setHeroSong] = useState<Song>(MOCK_SONGS[0]);
  const [isVideoVisible, setIsVideoVisible] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isCollected, setIsCollected] = useState(false);
  const [isExpanding, setIsExpanding] = useState(false);
  const [showQualityToast, setShowQualityToast] = useState(false);
  
  const timerRef = useRef<any>(null);

  // Smoothly update the hero preview when a song is focused
  useEffect(() => {
    if (isExpanding) return;
    setIsVideoVisible(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    
    timerRef.current = setTimeout(() => {
      setHeroSong(focusedSong);
      setIsVideoVisible(true);
    }, 400);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [focusedSong, isExpanding]);

  // Click on list item: Updates preview (Stay in MV) but doesn't navigate
  const handleSongSelect = (song: Song) => {
    if (isExpanding) return;
    setFocusedSong(song);
    setHeroSong(song);
    setIsVideoVisible(true);
  };

  // Only the Play Now button triggers the transition to PlayerView
  const handlePlayNow = (song: Song) => {
    if (isExpanding) return;
    
    setIsExpanding(true);
    setShowQualityToast(true);
    
    // Animate expansion, then trigger parent navigation
    setTimeout(() => {
      onSelectSong(song);
      // Reset local state after navigation
      setTimeout(() => {
        setIsExpanding(false);
        setShowQualityToast(false);
      }, 500);
    }, 800);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  const handleCollect = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsCollected(!isCollected);
  };

  return (
    <div className="w-full h-full overflow-y-auto snap-y snap-mandatory scroll-smooth scrollbar-hide bg-[#0a0a0a]">
      {/* SECTION 1: Discovery Hub */}
      <section className="relative w-full h-full snap-start flex flex-col pt-24 shrink-0 overflow-hidden">
        {/* Quality Upgrade Toast Overlay */}
        {showQualityToast && (
          <div className="absolute inset-0 z-[200] flex items-center justify-center pointer-events-none">
             <div className="bg-white/10 backdrop-blur-3xl border border-white/20 px-10 py-6 rounded-[2rem] flex items-center space-x-6 animate-pulse shadow-[0_40px_100px_rgba(0,0,0,0.8)]">
                <div className="bg-[#e03e3e] p-3 rounded-full">
                   <Sparkles size={32} className="text-white" />
                </div>
                <div className="space-y-1">
                   <p className="text-3xl font-black text-white italic tracking-tight">音频无缝升级</p>
                   <p className="text-zinc-400 font-bold uppercase tracking-widest text-sm">Preview 128kbps → Master Quality</p>
                </div>
             </div>
          </div>
        )}

        {/* Immersive Ambilight Background */}
        <div className="absolute inset-0 z-0 transition-all duration-700">
          <div className={`w-full h-full transition-all duration-1000 ease-out ${isVideoVisible || isExpanding ? 'opacity-60 blur-none scale-100' : 'opacity-40 blur-md scale-105'}`}>
            <img 
              src={heroSong.mvUrl} 
              className="w-full h-full object-cover" 
              alt="Hero Preview"
            />
          </div>
          <div className={`absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent transition-opacity duration-700 ${isExpanding ? 'opacity-0' : 'opacity-100'}`} />
          <div className={`absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/20 transition-opacity duration-700 ${isExpanding ? 'opacity-0' : 'opacity-100'}`} />
        </div>

        <div className="relative z-10 flex w-full h-full p-12 pr-6">
          {/* Left Column: Hero Content */}
          <div className={`h-full flex flex-col justify-end pb-24 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${isExpanding ? 'w-full' : 'w-[60%]'}`}>
            <div className={`transition-all duration-700 ${isVideoVisible || isExpanding ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
              <div className={`flex items-center space-x-4 mb-6 transition-opacity duration-500 ${isExpanding ? 'opacity-0' : 'opacity-100'}`}>
                <span className="bg-[#e03e3e] px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-[0.2em] text-white">Featured MV</span>
                <div className="flex items-center space-x-1 text-white/40 text-xs font-bold uppercase tracking-widest">
                  <Radio size={12} className="text-[#e03e3e]" />
                  <span>Now Previewing</span>
                </div>
              </div>
              <h1 className={`font-black mb-8 tracking-tighter drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] leading-tight text-white transition-all duration-700 ${isExpanding ? 'text-[10vw] text-center mb-16' : 'text-8xl'}`}>
                {heroSong.title}
              </h1>
              <div className={`flex items-center space-x-6 mb-12 transition-all duration-700 ${isExpanding ? 'justify-center' : ''}`}>
                 <div className={`rounded-full overflow-hidden border-2 border-white/20 shadow-2xl transition-all duration-700 ${isExpanding ? 'w-24 h-24' : 'w-16 h-16'}`}>
                   <img src={heroSong.cover} className="w-full h-full object-cover" alt="Artist" />
                 </div>
                 <p className={`font-medium italic transition-all duration-700 ${isExpanding ? 'text-white text-5xl' : 'text-white/70 text-4xl'}`}>— {heroSong.artist}</p>
              </div>
              <div className={`flex space-x-6 transition-opacity duration-500 ${isExpanding ? 'opacity-0' : 'opacity-100'}`}>
                <button 
                  onClick={() => handlePlayNow(heroSong)}
                  className="bg-white text-black px-12 py-5 rounded-full flex items-center space-x-4 font-black text-2xl hover:scale-105 transition active:scale-95 shadow-2xl"
                >
                  <Play fill="black" size={28} />
                  <span>立即播放</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: List and Interaction Panels */}
          <div className={`w-[40%] h-full flex flex-col transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${isExpanding ? 'opacity-0 translate-x-24 pointer-events-none' : 'opacity-100 translate-x-0'}`}>
            <div className="flex-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 flex flex-col overflow-hidden shadow-2xl">
              <div className="flex items-end justify-between mb-8">
                <h2 className="text-3xl font-black tracking-tight text-white/90">每日推荐</h2>
                <button className="text-zinc-500 text-sm font-bold hover:text-white transition">查看全部 &gt;</button>
              </div>
              <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-hide">
                {MOCK_SONGS.map((song) => {
                  const isFocused = focusedSong.id === song.id;
                  return (
                    <div 
                      key={song.id}
                      onMouseEnter={() => setFocusedSong(song)}
                      onClick={() => handleSongSelect(song)}
                      className={`
                        relative group flex items-center p-4 rounded-3xl transition-all duration-300 cursor-pointer border-2
                        ${isFocused ? 'bg-white/15 scale-[1.02] border-white/40 shadow-2xl' : 'border-transparent hover:bg-white/5'}
                      `}
                    >
                      <div className="relative w-28 h-20 flex-shrink-0 mr-6 overflow-hidden rounded-2xl bg-zinc-800">
                        <img src={song.cover} className="w-full h-full object-cover" alt={song.title} />
                        {isFocused && (
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <div className="flex items-end space-x-1.5 h-6">
                               <div className="w-1.5 bg-white animate-bounce" style={{ height: '60%', animationDuration: '0.6s' }} />
                               <div className="w-1.5 bg-white animate-bounce" style={{ height: '100%', animationDuration: '0.8s' }} />
                               <div className="w-1.5 bg-white animate-bounce" style={{ height: '80%', animationDuration: '0.7s' }} />
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className={`text-2xl font-bold truncate ${isFocused ? 'text-white' : 'text-zinc-300'}`}>{song.title}</h3>
                        <p className="text-zinc-500 text-lg truncate">{song.artist}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Feature Access Cards */}
            <div className="mt-6 pt-6 border-t border-white/10 relative">
              <h4 className="text-white/40 font-black mb-6 uppercase tracking-widest text-sm">云村特色体验</h4>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                 <div className="group relative h-24 bg-white/5 rounded-[2rem] border border-white/5 hover:bg-[#e03e3e]/20 hover:border-[#e03e3e]/30 transition-all cursor-pointer flex items-center p-5 space-x-4">
                    <div className="bg-white/10 p-2.5 rounded-2xl group-hover:bg-[#e03e3e] transition">
                      <Radio size={20} className="text-white" />
                    </div>
                    <p className="font-bold text-lg text-white">心动模式</p>
                 </div>
                 <div className="group relative h-24 bg-white/5 rounded-[2rem] border border-white/5 hover:bg-blue-500/20 hover:border-blue-500/30 transition-all cursor-pointer flex items-center p-5 space-x-4">
                    <div className="bg-white/10 p-2.5 rounded-2xl group-hover:bg-blue-500 transition">
                      <Music2 size={20} className="text-white" />
                    </div>
                    <p className="font-bold text-lg text-white">一起听</p>
                 </div>
              </div>

              <div className="flex gap-4">
                <div 
                  onClick={onOpenParty} 
                  className="flex-1 group relative bg-white/5 rounded-[2rem] border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer flex items-center p-5 space-x-4"
                >
                  <div className="bg-white p-2 rounded-xl group-hover:scale-105 transition-transform">
                    <QrCode size={40} color="black" />
                  </div>
                  <div>
                    <p className="font-black text-lg text-white">扫码加入派对</p>
                    <p className="text-zinc-500 text-[10px] font-medium">手机点歌 · 互动</p>
                  </div>
                </div>

                <div className="flex-1 bg-white/5 rounded-[2rem] border border-white/5 p-4 flex flex-col justify-center">
                   <div className="flex items-center space-x-2 mb-2">
                     <Activity size={14} className="text-green-400" />
                     <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">村友动态</span>
                   </div>
                   <div className="flex -space-x-2 overflow-hidden">
                      {[1,2,3,4].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0a0a0a] bg-zinc-800 overflow-hidden shadow-xl">
                          <img src={`https://picsum.photos/id/${100+i}/32/32`} alt="Avatar" />
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-40 animate-bounce transition-opacity ${isExpanding ? 'opacity-0' : 'opacity-40'}`}>
          <ChevronDown size={20} className="text-white" />
        </div>
      </section>

      {/* SECTION 2: Vertical MV Feed */}
      <section className="relative w-full h-full snap-start flex bg-black shrink-0 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={MOCK_SONGS[4].mvUrl} 
            className="w-full h-full object-cover" 
            alt="Vertical MV Preview"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
        </div>

        {/* Sidebar Interactions */}
        <div className="absolute right-12 bottom-32 flex flex-col items-center space-y-10 z-20">
          <div className="relative">
             <div className="w-20 h-20 rounded-full border-4 border-white overflow-hidden shadow-2xl">
               <img src={MOCK_SONGS[4].cover} className="w-full h-full object-cover" alt="Artist Profile" />
             </div>
             <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#e03e3e] w-8 h-8 rounded-full flex items-center justify-center text-white border-4 border-black">
                <Plus size={18} strokeWidth={4} />
             </div>
          </div>

          <div onClick={handleLike} className="flex flex-col items-center space-y-2 cursor-pointer group">
             <div className={`w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/20 group-hover:bg-white/20 transition-all ${isLiked ? 'scale-110' : ''}`}>
                <Heart size={32} className={`${isLiked ? 'text-[#e03e3e] fill-[#e03e3e]' : 'text-white'}`} />
             </div>
             <span className="text-xs font-black text-white">1.2w</span>
          </div>

          <div className="flex flex-col items-center space-y-2 group cursor-pointer">
             <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/20 group-hover:bg-white/20 transition">
                <MessageSquare size={32} className="text-white" />
             </div>
             <span className="text-xs font-black text-white">452</span>
          </div>

          <div className="pt-4">
             <div className="w-16 h-16 rounded-full bg-zinc-800 border-4 border-zinc-900 overflow-hidden vinyl-spin-fast">
                <img src={MOCK_SONGS[4].cover} className="w-full h-full object-cover" alt="Vinyl Disc" />
             </div>
          </div>
        </div>

        {/* Info Area: Bottom Left */}
        <div className="absolute bottom-12 left-12 z-20 flex flex-col items-start space-y-6">
           <div className="max-w-xl space-y-2">
              <h2 className="text-4xl font-black text-white">@{MOCK_SONGS[4].artist}</h2>
              <p className="text-xl text-white/90 font-medium">这首《{MOCK_SONGS[4].title}》的大屏视听效果真的无敌！#云村体验</p>
           </div>

           <div className="bg-black/40 backdrop-blur-xl border border-white/10 p-4 rounded-3xl flex items-center space-x-6 min-w-[400px]">
              <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                <img src={MOCK_SONGS[4].cover} className="w-full h-full object-cover" alt="Now Playing Card" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-2xl font-black text-white truncate">{MOCK_SONGS[4].title}</h3>
                <p className="text-white/50">{MOCK_SONGS[4].artist}</p>
              </div>
              <button 
                onClick={handleCollect}
                className={`px-8 py-3 rounded-xl font-black transition-all ${isCollected ? 'bg-white/10 text-[#e03e3e]' : 'bg-[#e03e3e] text-white hover:scale-105'}`}
              >
                {isCollected ? '已收藏' : '收藏'}
              </button>
           </div>
        </div>
      </section>
    </div>
  );
};

export default DiscoveryView;
