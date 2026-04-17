import styles from './Controls.module.css';

export default function Controls() {
  return (
    <div className={styles.controlsContainer}>
      <button className={styles.secondaryButton} aria-label="Sıfırla" title="Sıfırla">↺</button>
      <button className={styles.primaryButton}>BAŞLAT</button>
      <button className={styles.secondaryButton} aria-label="Sonraki Aşama" title="Sonraki Aşama">⏭</button>
    </div>
  );
}
