import { useTimer, MODES } from '../../context/TimerContext';
import styles from './Modes.module.css';

export default function Modes() {
  const { mode, changeMode } = useTimer();

  return (
    <div className={styles.modesContainer}>
      <button 
        className={`${styles.modeButton} ${mode === MODES.WORK ? styles.active : ''}`}
        onClick={() => changeMode(MODES.WORK)}
      >
        Çalışma
      </button>
      <button 
        className={`${styles.modeButton} ${mode === MODES.SHORT_BREAK ? styles.active : ''}`}
        onClick={() => changeMode(MODES.SHORT_BREAK)}
      >
        Kısa Mola
      </button>
      <button 
        className={`${styles.modeButton} ${mode === MODES.LONG_BREAK ? styles.active : ''}`}
        onClick={() => changeMode(MODES.LONG_BREAK)}
      >
        Uzun Mola
      </button>
    </div>
  );
}
