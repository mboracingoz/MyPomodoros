import { createContext, useContext, useState, useEffect } from 'react';
import { musicPlayer } from '../services/music/musicPlayerService';

const MusicContext = createContext();

export function MusicProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackName, setTrackName] = useState('Bağlanıyor...');
  const [isLoading, setIsLoading] = useState(true);
  
  const playlists = musicPlayer.getPlaylists();
  const [currentPlaylist, setCurrentPlaylist] = useState(playlists[0]);

  useEffect(() => {
    // Youtube Iframe API'nin renderlanması için küçük gizli bir div atıyoruz.
    const container = document.createElement('div');
    container.id = 'yt-player-container';
    container.style.display = 'none';
    document.body.appendChild(container);

    musicPlayer.init('yt-player-container', (stateCode) => {
      // 1: PLAYING, 2: PAUSED, 0: ENDED, 3: BUFFERING
      if (stateCode === 1) {
        setIsPlaying(true);
        // Youtube veriyi gecikmeli verebilir (Bufferingden sonra)
        setTimeout(() => setTrackName(musicPlayer.getTrackName()), 1500);
      } else if (stateCode === 2 || stateCode === 0) {
        setIsPlaying(false);
      }
    }).then(() => {
      setIsLoading(false);
      setTrackName('Hazır - Oynata Basın');
      musicPlayer.loadPlaylistData(currentPlaylist);
    });

    return () => {
      document.body.removeChild(container);
    };
  }, [currentPlaylist]);

  const togglePlay = () => {
    if (isLoading) return;
    if (isPlaying) {
      musicPlayer.pause();
    } else {
      musicPlayer.play();
      setTrackName(musicPlayer.getTrackName());
    }
  };

  const nextTrack = () => {
    if (isLoading) return;
    musicPlayer.next();
  };

  return (
    <MusicContext.Provider value={{
      isPlaying,
      trackName,
      isLoading,
      currentPlaylist,
      togglePlay,
      nextTrack
    }}>
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  return useContext(MusicContext);
}
