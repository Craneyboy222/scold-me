import { useState, useEffect, useCallback } from 'react';

interface TimerHook {
  time: number;
  start: () => void;
  stop: () => void;
  reset: () => void;
}

export const useTimer = (initialTime: number = 0): TimerHook => {
  const [time, setTime] = useState<number>(initialTime);
  const [isActive, setIsActive] = useState<boolean>(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isActive) {
      timer = setInterval(() => {
        setTime(time => time + 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isActive]);

  const start = useCallback(() => setIsActive(true), []);
  const stop = useCallback(() => setIsActive(false), []);
  const reset = useCallback(() => setTime(initialTime), [initialTime]);

  return { time, start, stop, reset };
};