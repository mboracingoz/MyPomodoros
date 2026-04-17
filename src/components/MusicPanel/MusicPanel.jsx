import { useMusic } from '../../context/MusicContext';
import styles from './MusicPanel.module.css';

export default function MusicPanel() {
  const { isPlaying, trackName, isLoading, volume, togglePlay, nextTrack, setVolumeLevel, currentPlaylist } = useMusic();

  return (
    <div className={styles.musicCard}>
      <div className={styles.infoArea}>
        <span className={styles.musicIcon} role="img" aria-label="music">
          {currentPlaylist?.emoji || '🎵'}
        </span>
        <div className={styles.trackInfo}>
          <p className={styles.trackName}>
            {isLoading
              ? 'Bağlanıyor...'
              : trackName
                ? (trackName.length > 28 ? trackName.substring(0, 25) + '...' : trackName)
                : (isPlaying ? 'Çalıyor...' : 'Hazır - Oynata Basın')}
          </p>
          <p className={styles.trackSource}>{currentPlaylist?.label || 'YouTube'}</p>
        </div>
      </div>

      <div className={styles.rightArea}>
        {/* Ses Seviyesi */}
        <div className={styles.volumeRow}>
          <span className={styles.volIcon}>{volume === 0 ? '🔇' : volume < 40 ? '🔉' : '🔊'}</span>
          <input
            id="volume-slider"
            type="range"
            min="0"
            max="100"
            value={volume}
            className={styles.volumeSlider}
            onChange={(e) => setVolumeLevel(Number(e.target.value))}
            title="Ses Seviyesi"
          />
        </div>

        {/* Kontroller */}
        <div className={styles.playbackControls}>
          <button
            className={styles.playBtn}
            onClick={togglePlay}
            disabled={isLoading}
            title={isPlaying ? 'Duraklat' : 'Oynat'}
          >
            {isPlaying ? '⏸' : '▶'}
          </button>
          <button
            className={styles.playBtn}
            onClick={nextTrack}
            disabled={isLoading || !isPlaying}
            title="Sonraki Şarkı"
          >
            ⏭
          </button>
        </div>
      </div>
    </div>
  );
}
