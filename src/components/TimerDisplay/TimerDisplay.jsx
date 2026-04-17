import { useTimer, MODES } from '../../context/TimerContext';
import styles from './TimerDisplay.module.css';

export default function TimerDisplay() {
  const { timeLeft, totalTime, mode } = useTimer();
  
  const radius = 104; 
  const circumference = 2 * Math.PI * radius;
  
  // Eğer çalışmıyorsa formül %100 dolu gösterebilir veya kaldığı yeri
  // Math.max kullanılarak %0 altına düşmesi önlenir.
  const fraction = Math.max(timeLeft / totalTime, 0);
  const strokeDashoffset = circumference - (fraction * circumference);

  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const seconds = (timeLeft % 60).toString().padStart(2, '0');

  // SVG rengini dinamik olarak değiştirmek için inline CSS değişkeni veya style
  let progressColor = 'var(--color-focus)';
  if (mode === MODES.SHORT_BREAK) progressColor = 'var(--color-short-break)';
  if (mode === MODES.LONG_BREAK) progressColor = 'var(--color-long-break)';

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
          style={{ stroke: progressColor }}
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <div className={styles.timeDisplay}>
        <span>{minutes}:{seconds}</span>
      </div>
    </div>
  );
}
