
import { Song, AtmosphereMood } from './types';

export const COLORS = {
  primary: '#e03e3e', // NetEase Red
  bg: '#0a0a0a',
  surface: '#1a1a1a',
  textSecondary: '#999999'
};

export const MOCK_SONGS: Song[] = [
  {
    id: '1',
    title: '泡沫 (G.E.M.重生版)',
    artist: 'G.E.M.邓紫棋',
    cover: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=400',
    mvUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=1920',
    color: '#4a3333',
    duration: '04:18',
    lyrics: [
      "就像被骗的我 是幸福的",
      "追究什么对错 你的谎言",
      "基于你还爱我",
      "美丽的泡沫 虽然一刹花火",
      "你所有承诺 虽然都太脆弱"
    ]
  },
  {
    id: '2',
    title: 'So Far Away',
    artist: 'David Guetta',
    cover: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=400',
    mvUrl: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=1920',
    color: '#f43f5e',
    duration: '03:03',
    lyrics: ["Wake up samurai", "City of dreams", "Chrome in my veins", "Burn it all down"]
  },
  {
    id: '3',
    title: '其实',
    artist: '薛之谦',
    cover: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?auto=format&fit=crop&q=80&w=400',
    mvUrl: 'https://images.unsplash.com/photo-1515592306755-8a21768259b5?auto=format&fit=crop&q=80&w=1920',
    color: '#222',
    duration: '04:01',
    lyrics: ["分开时难过不能说", "谁没谁不能活", "其实我早就知道结果", "只是不舍得"]
  },
  {
    id: '4',
    title: '将故事写成我们',
    artist: '林俊杰',
    cover: 'https://images.unsplash.com/photo-1514525253361-bee8718a340b?auto=format&fit=crop&q=80&w=400',
    mvUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=1920',
    color: '#34495e',
    duration: '05:12',
    lyrics: ["这辈子 能够遇见你", "已经 足够了", "将故事写成我们", "在这城市 慢慢老去"]
  },
  {
    id: '5',
    title: '在你的身边',
    artist: '盛哲',
    cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400',
    mvUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=1920',
    color: '#d35400',
    duration: '03:45',
    lyrics: ["我只想 在你身边", "不管 世界 怎么改变", "每一个 瞬间", "都是 永远"]
  }
];

export const ATMOSPHERE_MOODS: AtmosphereMood[] = [
  { id: 'chill', name: 'Chill', label: '慵懒惬意', bg: '#2d3436', description: '午后阳光，微风拂面' },
  { id: 'fire', name: 'Fire', label: '燥动全场', bg: '#d63031', description: '能量爆发，节奏至上' },
  { id: 'retro', name: 'Retro', label: '复古回潮', bg: '#fdcb6e', description: '黄金年代，经典永存' },
  { id: 'cyber', name: 'Cyber', label: '赛博纪元', bg: '#6c5ce7', description: '霓虹闪烁，未来已来' },
  { id: 'sleep', name: 'Sleep', label: '助眠冥想', bg: '#0984e3', description: '深蓝之境，安稳入睡' }
];
