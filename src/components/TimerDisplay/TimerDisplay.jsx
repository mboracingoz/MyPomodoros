import { memo } from 'react';
import { useTimer, MODES } from '../../context/TimerContext';
import styles from './TimerDisplay.module.css';

const TimerDisplay = memo(function TimerDisplay() {
  const { timeLeft, totalTime, mode } = useTimer();

  const size = 280;
  const strokeWidth = 10;
  const radius = (size / 2) - (strokeWidth * 2);
  const circumference = 2 * Math.PI * radius;

  const fraction = Math.max(timeLeft / totalTime, 0);
  const strokeDashoffset = circumference - (fraction * circumference);

  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const seconds = (timeLeft % 60).toString().padStart(2, '0');

  let progressColor = 'var(--color-focus)';
  if (mode === MODES.SHORT_BREAK) progressColor = 'var(--color-short-break)';
  if (mode === MODES.LONG_BREAK) progressColor = 'var(--color-long-break)';

  return (
    <div className={styles.timerWrapper}>
      <svg
        className={styles.ringSvg}
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
      >
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          className={styles.trackContent}
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          className={styles.progressContent}
          style={{ stroke: progressColor }}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <div className={styles.timeDisplay} aria-live="polite" aria-atomic="true">
        <span>{minutes}:{seconds}</span>
      </div>
    </div>
  );
});

export default TimerDisplay;
