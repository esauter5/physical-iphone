export interface Song {
  title: string;
  artist: string;
  album: string;
  albumArt: string;
  duration: string;
  currentTime: string;
  durationSeconds: number;
  currentSeconds: number;
  audioUrl?: string; // URL to the audio file for streaming
}

// Collection of free music from various sources (Creative Commons / Public Domain)
const songs: Song[] = [
  {
    title: "Brandenburg Concerto No. 3",
    artist: "Johann Sebastian Bach",
    album: "Public Domain Classics",
    albumArt: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    duration: "5:42",
    currentTime: "0:00",
    durationSeconds: 342,
    currentSeconds: 0,
    audioUrl: "https://archive.org/download/jsbach_branconc_1/bach_brandenburg_3_1_lq.mp3"
  },
  {
    title: "Für Elise",
    artist: "Ludwig van Beethoven",
    album: "Piano Masterpieces",
    albumArt: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    duration: "3:12",
    currentTime: "0:00",
    durationSeconds: 192,
    currentSeconds: 0,
    audioUrl: "https://archive.org/download/ForElise_755/ForElise.mp3"
  },
  {
    title: "Eine kleine Nachtmusik - 1st Movement",
    artist: "Wolfgang Amadeus Mozart",
    album: "Serenade No. 13",
    albumArt: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    duration: "6:03",
    currentTime: "0:00",
    durationSeconds: 363,
    currentSeconds: 0,
    audioUrl: "https://archive.org/download/EineKleineNachtmusik-Allegro/EineKleineNachtmusik-Allegro.mp3"
  },
  {
    title: "The Four Seasons - Spring",
    artist: "Antonio Vivaldi",
    album: "Le quattro stagioni",
    albumArt: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    duration: "3:26",
    currentTime: "0:00",
    durationSeconds: 206,
    currentSeconds: 0,
    audioUrl: "https://archive.org/download/The4Seasons_vivaldi/spring.mp3"
  },
  {
    title: "Moonlight Sonata - 1st Movement",
    artist: "Ludwig van Beethoven",
    album: "Piano Sonata No. 14",
    albumArt: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    duration: "5:18",
    currentTime: "0:00",
    durationSeconds: 318,
    currentSeconds: 0,
    audioUrl: "https://archive.org/download/MoonlightSonata_755/Moonlight_Sonata-1st_Movement.mp3"
  }
];

let currentSongIndex = 0;

export const getMockSong = (): Song => {
  return songs[currentSongIndex];
};

export const getAllSongs = (): Song[] => {
  return songs;
};

export const setCurrentSong = (index: number): void => {
  if (index >= 0 && index < songs.length) {
    currentSongIndex = index;
  }
};

export const getNextSong = (): Song => {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  return songs[currentSongIndex];
};

export const getPreviousSong = (): Song => {
  currentSongIndex = currentSongIndex === 0 ? songs.length - 1 : currentSongIndex - 1;
  return songs[currentSongIndex];
};

