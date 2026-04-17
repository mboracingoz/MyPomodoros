import styles from './TimerDisplay.module.css';

export default function TimerDisplay() {
  const radius = 104; // variables.css'den
  const circumference = 2 * Math.PI * radius;
  // Görsel test için %20 doluluk (%80 boşluk)
  const strokeDashoffset = circumference - (0.8 * circumference);

  return (
    <div className={styles.timerWrapper}>
      <svg className={styles.ringSvg} width="240" height="240" viewBox="0 0 240 240">
        <circle 
          cx="120" cy="120" r={radius} 
          className={styles.trackContent}
          strokeWidth="8"
          fill="transparent"
        />
        <circle 
          cx="120" cy="120" r={radius} 
          className={styles.progressContent}
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <div className={styles.timeDisplay}>
        <span>25:00</span>
      </div>
    </div>
  );
}
