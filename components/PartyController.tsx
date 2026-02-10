
import React from 'react';
import { X, QrCode, Users, Send, Smile } from 'lucide-react';

interface Props {
  onClose: () => void;
}

const PartyController: React.FC<Props> = ({ onClose }) => {
  return (
    <div className="absolute inset-0 z-[2000] flex items-center justify-center animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={onClose} />
      
      <div className="relative bg-[#1a1a1a] w-[1200px] h-[720px] rounded-[3rem] border border-white/10 shadow-2xl flex overflow-hidden">
        {/* Left: QR & Invite */}
        <div className="w-1/2 p-16 flex flex-col items-center justify-center border-r border-white/10">
          <div className="bg-white p-8 rounded-[3rem] mb-12 shadow-[0_0_60px_rgba(255,255,255,0.1)]">
            <QrCode size={300} color="black" />
          </div>
          <h2 className="text-5xl font-black mb-6">加入派对控制</h2>
          <p className="text-xl text-zinc-500 text-center max-w-md">扫码即可加入当前房间，协同点歌、发送表情、参与抢答。</p>
        </div>

        {/* Right: Room Status */}
        <div className="w-1/2 p-16 flex flex-col">
          <div className="flex justify-between items-center mb-12">
            <h3 className="text-3xl font-bold">房间状态</h3>
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-4 border-[#1a1a1a] bg-zinc-700 flex items-center justify-center text-sm font-bold">
                   <img src={`https://picsum.photos/id/${100+i}/50/50`} className="w-full h-full rounded-full object-cover" alt="avatar" />
                </div>
              ))}
              <div className="w-12 h-12 rounded-full border-4 border-[#1a1a1a] bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-500">
                +12
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-6 overflow-y-auto pr-4">
            <div className="flex items-center justify-between p-6 bg-white/5 rounded-3xl">
              <div className="flex items-center space-x-4">
                <Users className="text-[#e03e3e]" />
                <div>
                  <p className="font-bold text-lg">村民小李 加入了房间</p>
                  <p className="text-zinc-500 text-sm">刚刚</p>
                </div>
              </div>
              <div className="text-2xl">👋</div>
            </div>

            <div className="flex items-center justify-between p-6 bg-[#e03e3e]/10 rounded-3xl border border-[#e03e3e]/20">
              <div className="flex items-center space-x-4">
                <Send className="text-[#e03e3e]" />
                <div>
                  <p className="font-bold text-lg text-[#e03e3e]">插队点歌: Night City</p>
                  <p className="text-zinc-500 text-sm">由 派对之王 发起</p>
                </div>
              </div>
              <Smile className="text-[#e03e3e]" />
            </div>

            {[1, 2].map(i => (
                <div key={i} className="flex items-center justify-between p-6 bg-white/5 rounded-3xl opacity-50">
                    <div className="h-4 w-32 bg-zinc-700 rounded" />
                    <div className="h-4 w-12 bg-zinc-700 rounded" />
                </div>
            ))}
          </div>

          <button 
            onClick={onClose}
            className="mt-8 w-full py-4 bg-white/10 rounded-2xl font-bold hover:bg-white/20 transition"
          >
            返回浏览 (ESC)
          </button>
        </div>

        <button 
          onClick={onClose}
          className="absolute top-10 right-10 text-zinc-500 hover:text-white transition"
        >
          <X size={40} />
        </button>
      </div>
    </div>
  );
};

export default PartyController;
