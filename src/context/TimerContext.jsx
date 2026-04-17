import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { soundService } from '../services/soundService';
import { notificationService } from '../services/notificationService';
import { useStorage } from '../hooks/useStorage';

const TimerContext = createContext();

export const MODES = {
  WORK: 'WORK',
  SHORT_BREAK: 'SHORT_BREAK',
  LONG_BREAK: 'LONG_BREAK'
};

const DEFAULT_TIMES = {
  [MODES.WORK]: 25 * 60,
  [MODES.SHORT_BREAK]: 5 * 60,
  [MODES.LONG_BREAK]: 15 * 60
};

export function TimerProvider({ children }) {
  const [mode, setMode] = useState(MODES.WORK);
  const [timeLeft, setTimeLeft] = useState(DEFAULT_TIMES[MODES.WORK]);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useStorage('pomodoro_sessions', 0);
  
  const timerRef = useRef(null);
  const expectedEndTime = useRef(null);

  const getModeDuration = (targetMode) => DEFAULT_TIMES[targetMode];

  const handleComplete = useCallback(() => {
    setIsRunning(false);
    expectedEndTime.current = null;
    soundService.playDing();
    
    let nextMode = MODES.SHORT_BREAK;
    
    if (mode === MODES.WORK) {
      const newSessionCount = sessionsCompleted + 1;
      setSessionsCompleted(newSessionCount);
      notificationService.send('Pomodoro Bitti!', 'Harika iş çıkardın, mola zamanı.');
      
      if (newSessionCount % 4 === 0) {
        nextMode = MODES.LONG_BREAK;
      }
    } else {
      nextMode = MODES.WORK;
      notificationService.send('Mola Bitti!', 'Yeniden odaklanma zamanı.');
    }
    
    changeMode(nextMode);
  }, [mode, sessionsCompleted, setSessionsCompleted]);

  useEffect(() => {
    if (!isRunning) return;

    expectedEndTime.current = Date.now() + timeLeft * 1000;

    const tick = () => {
      const now = Date.now();
      const remaining = Math.round((expectedEndTime.current - now) / 1000);

      if (remaining <= 0) {
        setTimeLeft(0);
        handleComplete();
      } else {
        setTimeLeft(remaining);
        // Zamanlayıcıyı en yakın saniyeye eşitle (Drift önlemi)
        timerRef.current = setTimeout(tick, 1000 - (now % 1000));
      }
    };

    timerRef.current = setTimeout(tick, 1000 - (Date.now() % 1000));

    return () => clearTimeout(timerRef.current);
  }, [isRunning, handleComplete]);

  const toggleTimer = () => {
    soundService.unlock();
    notificationService.requestPermission();
    
    if (isRunning) {
      setIsRunning(false);
      expectedEndTime.current = null;
    } else {
      setIsRunning(true);
    }
  };

  const resetTimer = () => {
    setIsRunning(false);
    expectedEndTime.current = null;
    setTimeLeft(getModeDuration(mode));
  };
  
  const skipSession = () => {
      setIsRunning(false);
      expectedEndTime.current = null;
      setTimeLeft(0);
      handleComplete();
  }

  const changeMode = (newMode) => {
    setIsRunning(false);
    expectedEndTime.current = null;
    setMode(newMode);
    setTimeLeft(getModeDuration(newMode));
  };

  useEffect(() => {
    // Sayfa başlığını sekmeler arası gezinirken belli olması için güncelle
    const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
    const seconds = (timeLeft % 60).toString().padStart(2, '0');
    const modeStr = mode === MODES.WORK ? '💻' : '☕';
    document.title = `${minutes}:${seconds} ${modeStr} - Pomodoro`;
  }, [timeLeft, mode]);

  const value = {
    mode,
    timeLeft,
    totalTime: getModeDuration(mode),
    isRunning,
    sessionsCompleted,
    changeMode,
    toggleTimer,
    resetTimer,
    skipSession
  };

  return (
    <TimerContext.Provider value={value}>
      {children}
    </TimerContext.Provider>
  );
}

export function useTimer() {
  return useContext(TimerContext);
}
