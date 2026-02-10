
import React, { useState, useEffect } from 'react';
import { Song } from '../types';
import { 
  ChevronLeft, Mic2, Volume2, Settings, QrCode, 
  SkipForward, RotateCcw, VolumeX, Music, Heart, Sparkles 
} from 'lucide-react';

interface Props {
  song: Song;
  onClose: () => void;
}

const KaraokeRoomView: React.FC<Props> = ({ song, onClose }) => {
  const [isVocalOff, setIsVocalOff] = useState(true);
  const [progress, setProgress] = useState(15);
  const [currentLine, setCurrentLine] = useState(1);
  const [micVolume, setMicVolume] = useState(75);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(p => (p + 0.05) % 100);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[2000] bg-black text-white flex flex-col overflow-hidden animate-in fade-in zoom-in duration-500">
      {/* Immersive Background Stage */}
      <div className="absolute inset-0 z-0">
        <img src={song.mvUrl} className="w-full h-full object-cover opacity-30 blur-xl scale-110" alt="Stage" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60" />
        
        {/* Dynamic Light Rays */}
        <div className="absolute top-0 left-1/4 w-1 bg-white/10 h-full -rotate-12 blur-md animate-pulse" />
        <div className="absolute top-0 right-1/4 w-1 bg-white/10 h-full rotate-12 blur-md animate-pulse delay-700" />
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
            <h1 className="text-4xl font-black">{song.title}</h1>
            <p className="text-zinc-500 font-bold uppercase tracking-widest">{song.artist}</p>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-3 bg-[#e03e3e]/20 border border-[#e03e3e]/40 px-6 py-2 rounded-2xl">
            <Sparkles size={20} className="text-[#e03e3e]" />
            <span className="font-black text-white italic">AI 实时消音中</span>
          </div>
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/20">
            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" alt="User" />
          </div>
        </div>
      </header>

      {/* Main Lyrics Stage */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-40">
        <div className="space-y-16 text-center w-full max-w-6xl">
          {song.lyrics.map((line, i) => {
            const isActive = i === currentLine;
            const isPrevious = i < currentLine;
            return (
              <p 
                key={i} 
                className={`
                  text-7xl font-black transition-all duration-700 tracking-tight
                  ${isActive ? 'text-white scale-110 drop-shadow-[0_0_30px_rgba(255,255,255,0.4)]' : 'text-white/20 scale-100'}
                  ${isPrevious ? 'opacity-10' : 'opacity-100'}
                `}
              >
                {line}
              </p>
            );
          })}
        </div>
      </div>

      {/* Control Dashboard */}
      <footer className="relative z-10 bg-gradient-to-t from-black to-transparent pt-12 pb-12 px-12">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Progress Bar */}
          <div className="flex items-center space-x-6">
            <span className="font-mono text-zinc-500 font-bold">00:42</span>
            <div className="flex-1 h-3 bg-white/10 rounded-full relative overflow-hidden">
              <div className="absolute inset-y-0 left-0 bg-[#e03e3e] rounded-full shadow-[0_0_15px_#e03e3e]" style={{ width: `${progress}%` }} />
            </div>
            <span className="font-mono text-zinc-500 font-bold">{song.duration}</span>
          </div>

          <div className="grid grid-cols-3 items-center">
            {/* Left Controls: Vocal removal / original */}
            <div className="flex items-center space-x-6">
              <button 
                onClick={() => setIsVocalOff(!isVocalOff)}
                className={`
                  flex items-center space-x-4 px-8 py-4 rounded-3xl border transition-all duration-300
                  ${isVocalOff ? 'bg-[#e03e3e] border-[#e03e3e] shadow-[0_0_30px_rgba(224,62,62,0.3)]' : 'bg-white/5 border-white/10 text-zinc-400'}
                `}
              >
                {isVocalOff ? <VolumeX size={24} /> : <Volume2 size={24} />}
                <span className="text-xl font-black">{isVocalOff ? '人声已消音' : '原声伴唱'}</span>
              </button>
              
              <div className="h-12 w-px bg-white/10 mx-2" />
              
              <button className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 text-zinc-400 transition">
                <Settings size={28} />
              </button>
            </div>

            {/* Center: Playback Control */}
            <div className="flex items-center justify-center space-x-12">
              <button className="p-4 text-zinc-400 hover:text-white transition active:scale-90"><RotateCcw size={32} /></button>
              <button className="bg-white text-black p-8 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition">
                <Mic2 size={40} fill="black" />
              </button>
              <button className="p-4 text-zinc-400 hover:text-white transition active:scale-90"><SkipForward size={32} /></button>
            </div>

            {/* Right: Mic Status & QR */}
            <div className="flex items-center justify-end space-x-8">
              <div className="flex items-center space-x-4 bg-white/5 px-6 py-3 rounded-2xl border border-white/5">
                <Mic2 size={20} className="text-[#e03e3e]" />
                <div className="w-32 h-1.5 bg-white/10 rounded-full relative overflow-hidden">
                  <div className="absolute inset-y-0 left-0 bg-green-400" style={{ width: `${micVolume}%` }} />
                </div>
                <span className="text-sm font-bold text-zinc-500">{micVolume}%</span>
              </div>

              <div className="group relative flex items-center space-x-4 p-3 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 cursor-pointer transition">
                <div className="bg-white p-1 rounded-lg">
                  <QrCode size={36} color="black" />
                </div>
                <div className="pr-2">
                  <p className="text-xs font-black">扫码点歌</p>
                  <p className="text-[10px] text-zinc-500">多人合唱模式</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default KaraokeRoomView;
