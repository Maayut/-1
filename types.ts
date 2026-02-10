
export type NavigationTab = 'Search' | 'My' | 'Discover' | 'Playlist' | 'Ranking' | 'Atmosphere' | 'Entertainment';

export type PlayerMode = 'MV' | 'Vinyl' | 'Wallpaper';

export interface Song {
  id: string;
  title: string;
  artist: string;
  cover: string;
  mvUrl?: string;
  color: string;
  lyrics: string[];
  duration: string;
}

export interface AtmosphereMood {
  id: string;
  name: string;
  label: string;
  bg: string;
  description: string;
}
