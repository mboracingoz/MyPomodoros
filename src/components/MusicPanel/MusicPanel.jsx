import styles from './MusicPanel.module.css';

export default function MusicPanel() {
  return (
    <div className={styles.musicCard}>
      <div className={styles.infoArea}>
        <span className={styles.musicIcon} role="img" aria-label="music">🎵</span>
        <div className={styles.trackInfo}>
          <p className={styles.trackName}>Lofi Hip-Hop Radio</p>
          <p className={styles.trackSource}>Bekleniyor...</p>
        </div>
      </div>
      <div className={styles.playbackControls}>
         <button className={styles.playBtn} aria-label="Oynat">▶</button>
      </div>
    </div>
  );
}
