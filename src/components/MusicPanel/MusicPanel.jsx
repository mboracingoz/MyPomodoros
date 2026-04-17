import { useMusic } from '../../context/MusicContext';
import styles from './MusicPanel.module.css';

export default function MusicPanel() {
  const { isPlaying, trackName, isLoading, togglePlay, nextTrack, currentPlaylist } = useMusic();

  return (
    <div className={styles.musicCard}>
      <div className={styles.infoArea}>
        <span className={styles.musicIcon} role="img" aria-label="music">
          {currentPlaylist?.emoji || '🎵'}
        </span>
        <div className={styles.trackInfo}>
          <p className={styles.trackName}>
            {isLoading ? 'Bağlanıyor...' : (trackName.length > 30 ? trackName.substring(0, 27) + '...' : trackName)}
          </p>
          <p className={styles.trackSource}>{currentPlaylist?.label || 'YouTube Stream'}</p>
        </div>
      </div>
      <div className={styles.playbackControls}>
         <button 
           className={styles.playBtn} 
           onClick={togglePlay} 
           disabled={isLoading}
           title="Oynat/Duraklat"
         >
           {isPlaying ? '⏸' : '▶'}
         </button>
         <button 
           className={styles.playBtn} 
           style={{ marginLeft: '8px' }}
           onClick={nextTrack} 
           disabled={isLoading || !isPlaying}
           title="Sonraki Şarkı"
         >
           ⏭
         </button>
      </div>
    </div>
  );
}
