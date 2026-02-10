
import React, { useState } from 'react';
import { ATMOSPHERE_MOODS } from '../constants';
import { Play, Wind, Flame, History, Zap, Moon } from 'lucide-react';

interface Props {
  onSelect: () => void;
}

const AtmosphereView: React.FC<Props> = ({ onSelect }) => {
  const [focusedId, setFocusedId] = useState(ATMOSPHERE_MOODS[0].id);

  const getIcon = (id: string) => {
    switch (id) {
      case 'chill': return <Wind size={36} />;
      case 'fire': return <Flame size={36} />;
      case 'retro': return <History size={36} />;
      case 'cyber': return <Zap size={36} />;
      case 'sleep': return <Moon size={36} />;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col w-full h-full px-12 pt-32 pb-12 overflow-hidden bg-black">
      {/* Header Section */}
      <div className="mb-12 relative z-10">
        <div className="flex items-center space-x-4 mb-2">
          <div className="w-1.5 h-8 bg-[#e03e3e] rounded-full" />
          <h1 className="text-6xl font-black tracking-tight text-white">氛围</h1>
        </div>
        <p className="text-zinc-500 text-xl font-medium ml-6">
          让音乐定义你的生活空间 <span className="mx-2 text-zinc-700">|</span> 3s 无感切歌 Crossfade 已就绪
        </p>
      </div>

      {/* Grid Section */}
      <div className="flex-1 grid grid-cols-5 gap-8">
        {ATMOSPHERE_MOODS.map((mood) => {
          const isFocused = focusedId === mood.id;
          return (
            <div 
              key={mood.id}
              onMouseEnter={() => setFocusedId(mood.id)}
              onClick={isFocused ? onSelect : undefined}
              className={`
                relative flex flex-col h-full rounded-[3rem] p-10 cursor-pointer transition-all duration-500 ease-out
                ${isFocused ? 'scale-105 z-20 shadow-2xl' : 'opacity-40 grayscale-[0.3] scale-100'}
              `}
              style={{ 
                backgroundColor: mood.bg,
                boxShadow: isFocused ? `0 40px 80px -20px ${mood.bg}cc` : 'none',
                transform: isFocused ? 'translateY(-10px) scale(1.05)' : 'translateY(0) scale(1)'
              }}
            >
              {/* Background Glow for Focused Item */}
              {isFocused && (
                <div 
                  className="absolute inset-0 rounded-[3rem] opacity-30 animate-pulse"
                  style={{ boxShadow: `inset 0 0 100px 20px white` }}
                />
              )}

              {/* Icon Container */}
              <div className={`
                mb-10 p-5 rounded-3xl w-fit transition-transform duration-500
                ${isFocused ? 'bg-white/20 backdrop-blur-md rotate-3 scale-110' : 'bg-black/20'}
              `}>
                {getIcon(mood.id)}
              </div>

              {/* Mood Info */}
              <div className="mt-auto space-y-3 relative z-10">
                <h3 className="text-5xl font-black tracking-tighter text-white">{mood.name}</h3>
                <p className="text-2xl font-bold opacity-90 text-white">{mood.label}</p>
                <div className={`w-12 h-1 bg-white/20 rounded-full transition-all duration-500 ${isFocused ? 'w-24 bg-white/60' : ''}`} />
                <p className={`text-base opacity-60 leading-relaxed pt-2 transition-opacity duration-500 text-white ${isFocused ? 'opacity-100' : 'opacity-40'}`}>
                  {mood.description}
                </p>
              </div>
              
              {/* Central Play Indicator */}
              {isFocused && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center animate-[ping_3s_infinite]" />
                  <div className="absolute w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl">
                    <Play fill="black" className="ml-1.5" size={40} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Hint */}
      <div className="mt-8 flex justify-center items-center space-x-4 opacity-30">
        <div className="w-12 h-px bg-white/20" />
        <span className="text-sm font-bold tracking-[0.4em] uppercase text-white">Select Mood to Start Immersive Experience</span>
        <div className="w-12 h-px bg-white/20" />
      </div>
    </div>
  );
};

export default AtmosphereView;
