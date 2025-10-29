export interface Song {
  title: string;
  artist: string;
  album: string;
  albumArt: string;
  duration: string;
  currentTime: string;
  durationSeconds: number;
  currentSeconds: number;
}

export const getMockSong = (): Song => {
  return {
    title: "Here Comes the Sun",
    artist: "The Beatles",
    album: "Abbey Road",
    albumArt: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
    duration: "3:05",
    currentTime: "1:23",
    durationSeconds: 185,
    currentSeconds: 83,
  };
};

