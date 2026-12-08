export type Lyric = {
  id: string;
  text: string;
  meaning: string;
};

export type Song = {
  title: string;
  artist: string;
  description: string;
  lyrics: Lyric[];
};
