
import React, { useState, useEffect, useCallback } from 'react';
import { NavigationTab, PlayerMode, Song } from './types';
import { MOCK_SONGS, COLORS } from './constants';
import TopNavigation from './components/TopNavigation';
import DiscoveryView from './components/DiscoveryView';
import PlayerView from './components/PlayerView';
import AtmosphereView from './components/AtmosphereView';
import EntertainmentView from './components/EntertainmentView';
import RankingView from './components/RankingView';
import PlaylistSquareView from './components/PlaylistSquareView';
import PartyController from './components/PartyController';
import MobileMockup from './components/MobileMockup';
import KaraokeRoomView from './components/KaraokeRoomView';
import MusicGamesView from './components/MusicGamesView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavigationTab>('Discover');
  const [currentSong, setCurrentSong] = useState<Song>(MOCK_SONGS[0]);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [isKaraokeOpen, setIsKaraokeOpen] = useState(false);
  const [isMusicGamesOpen, setIsMusicGamesOpen] = useState(false);
  const [showPartyController, setShowPartyController] = useState(false);
  const [showMobile, setShowMobile] = useState(false);

  // Keyboard Navigation simulation
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      if (!isPlayerOpen && !isKaraokeOpen && !isMusicGamesOpen) setShowPartyController(true);
    }
    if (e.key === 'Escape') {
      setIsPlayerOpen(false);
      setIsKaraokeOpen(false);
      setIsMusicGamesOpen(false);
      setShowPartyController(false);
    }
  }, [isPlayerOpen, isKaraokeOpen, isMusicGamesOpen]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const renderContent = () => {
    if (isMusicGamesOpen) {
      return (
        <MusicGamesView 
          onClose={() => setIsMusicGamesOpen(false)} 
        />
      );
    }

    if (isKaraokeOpen) {
      return (
        <KaraokeRoomView 
          song={currentSong} 
          onClose={() => setIsKaraokeOpen(false)} 
        />
      );
    }

    if (isPlayerOpen) {
      return (
        <PlayerView 
          song={currentSong} 
          onClose={() => setIsPlayerOpen(false)} 
        />
      );
    }

    switch (activeTab) {
      case 'Discover':
        return (
          <DiscoveryView 
            onOpenParty={() => setShowPartyController(true)}
            onSelectSong={(song) => {
              setCurrentSong(song);
              setIsPlayerOpen(true);
            }} 
          />
        );
      case 'Playlist':
        return <PlaylistSquareView />;
      case 'Ranking':
        return <RankingView />;
      case 'Atmosphere':
        return <AtmosphereView onSelect={() => setIsPlayerOpen(true)} />;
      case 'Entertainment':
        return (
          <EntertainmentView 
            onEnterKaraoke={() => {
              setCurrentSong(MOCK_SONGS[0]);
              setIsKaraokeOpen(true);
            }} 
            onEnterGames={() => {
              setIsMusicGamesOpen(true);
            }}
          />
        );
      default:
        return (
          <div className="flex items-center justify-center h-full text-zinc-500 text-2xl">
            {activeTab} Content Area (Preserved Styling)
          </div>
        );
    }
  };

  return (
    <div className="relative w-full h-screen bg-[#0a0a0a] overflow-hidden text-white flex flex-col">
      {/* Top Navigation */}
      {!isPlayerOpen && !isKaraokeOpen && !isMusicGamesOpen && (
        <TopNavigation 
          activeTab={activeTab} 
          onTabChange={(tab) => {
            setActiveTab(tab);
            setShowPartyController(false);
          }} 
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden relative">
        {renderContent()}
      </main>

      {/* Party Controller Overlay */}
      {showPartyController && (
        <PartyController onClose={() => setShowPartyController(false)} />
      )}

      {/* Floating Action Buttons for Demo Purposes */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-[9999]">
        <button 
          onClick={() => setShowMobile(!showMobile)}
          className="bg-[#e03e3e] px-4 py-2 rounded-full shadow-lg font-bold text-sm hover:scale-105 transition-transform"
        >
          {showMobile ? 'Hide Phone' : 'Show Phone UI'}
        </button>
      </div>

      {/* Mobile Simulator */}
      {showMobile && (
        <div className="fixed right-10 top-1/2 -translate-y-1/2 z-[10000]">
          <MobileMockup onClose={() => setShowMobile(false)} />
        </div>
      )}
    </div>
  );
};

export default App;
