import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { musicPlayer } from '../services/music/musicPlayerService';

const MusicContext = createContext();

export function MusicProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackName, setTrackName] = useState('Bağlanıyor...');
  const [isLoading, setIsLoading] = useState(true);
  const [volume, setVolume] = useState(70);
  
  const playlists = musicPlayer.getPlaylists();
  const [currentPlaylist] = useState(playlists[0]);
  
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    // React'in DOM'dan haberi olmaması için (crash engelleme) manuel yaratılır
    const ytWrapper = document.createElement('div');
    ytWrapper.style.position = 'absolute';
    ytWrapper.style.top = '-9999px';
    ytWrapper.style.width = '1px';
    ytWrapper.style.height = '1px';
    ytWrapper.style.opacity = '0.01';
    
    const ytContainer = document.createElement('div');
    ytContainer.id = 'yt-player-container';
    ytWrapper.appendChild(ytContainer);
    
    document.body.appendChild(ytWrapper);

    musicPlayer.init('yt-player-container', (stateCode) => {
      if (stateCode === 1) {
        setIsPlaying(true);
        setTimeout(() => setTrackName(musicPlayer.getTrackName()), 1500);
      } else if (stateCode === 2 || stateCode === 0) {
        setIsPlaying(false);
      }
    }).then(() => {
      setIsLoading(false);
      setTrackName('Hazır - Oynata Basın');
      musicPlayer.loadPlaylistData(currentPlaylist);
    }).catch(err => {
      console.error(err);
      setIsLoading(false);
      setTrackName('Fallback Aktif');
    });

  }, [currentPlaylist]);

  const togglePlay = () => {
    if (isLoading) return;
    if (isPlaying) {
      musicPlayer.pause();
    } else {
      musicPlayer.play();
      setTrackName('Yükleniyor...');
    }
  };

  const nextTrack = () => {
    if (isLoading) return;
    musicPlayer.next();
  };

  const setVolumeLevel = (v) => {
    setVolume(v);
    musicPlayer.setVolume(v);
  };

  return (
    <MusicContext.Provider value={{
      isPlaying,
      trackName,
      isLoading,
      volume,
      currentPlaylist,
      togglePlay,
      nextTrack,
      setVolumeLevel
    }}>
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  return useContext(MusicContext);
}
