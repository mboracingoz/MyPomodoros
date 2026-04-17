import { useTimer } from '../../context/TimerContext';
import styles from './Controls.module.css';

export default function Controls() {
  const { isRunning, toggleTimer, resetTimer, skipSession } = useTimer();

  return (
    <div className={styles.controlsContainer}>
      <button className={styles.secondaryButton} aria-label="Sıfırla" title="Sıfırla" onClick={resetTimer}>↺</button>
      <button className={styles.primaryButton} onClick={toggleTimer}>
        {isRunning ? 'DURAKLAT' : 'BAŞLAT'}
      </button>
      <button className={styles.secondaryButton} aria-label="Sonraki Aşama" title="Sonraki Aşama" onClick={skipSession}>⏭</button>
    </div>
  );
}
