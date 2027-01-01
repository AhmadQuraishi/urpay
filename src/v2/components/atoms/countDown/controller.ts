import { useCallback, useEffect, useRef, useState } from 'react';

interface UseTimerOptions {
  initialSeconds?: number;
  autoStart?: boolean;
  onTimerEnd?: () => void;
  onTick?: (remainingSeconds: number) => void;
}

interface UseTimerReturn {
  currentTimer: string;
  remainingSeconds: number;
  isTimerFinished: boolean;
  isTimerRunning: boolean;
  startTimer: (seconds?: number) => void;
  pauseTimer: () => void;
  resumeTimer: () => void;
  resetTimer: (seconds?: number) => void;
  secondsToTimer: (seconds: number) => string;
}

export const useTimer = ({
  initialSeconds = 60,
  autoStart = true,
  onTimerEnd,
  onTick,
}: UseTimerOptions = {}): UseTimerReturn => {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(initialSeconds);
  const [isTimerFinished, setIsTimerFinished] = useState<boolean>(initialSeconds <= 0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false); // Start as false initially

  const clearTimers = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const secondsToTimer = useCallback((seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSecs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSecs
      .toString()
      .padStart(2, '0')}`;
  }, []);

  const [currentTimer, setCurrentTimer] = useState<string>(secondsToTimer(initialSeconds));

  const startTimer = useCallback((seconds?: number) => {
    clearTimers();
    const startSeconds = seconds ?? initialSeconds;
    setRemainingSeconds(startSeconds);
    setIsTimerFinished(startSeconds <= 0);
    setIsTimerRunning(true);
    setCurrentTimer(secondsToTimer(startSeconds));
  }, [clearTimers, initialSeconds, secondsToTimer]);

  const pauseTimer = useCallback(() => {
    clearTimers();
    setIsTimerRunning(false);
  }, [clearTimers]);

  const resumeTimer = useCallback(() => {
    if (remainingSeconds > 0 && !isTimerFinished) {
      setIsTimerRunning(true);
    }
  }, [remainingSeconds, isTimerFinished]);

  const resetTimer = useCallback((seconds?: number) => {
    startTimer(seconds);
  }, [startTimer]);

  // Timer countdown logic
  useEffect(() => {
    if (!isTimerRunning || remainingSeconds <= 0 || isTimerFinished) {
      if (remainingSeconds <= 0 && !isTimerFinished) {
        setIsTimerFinished(true);
        onTimerEnd?.();
      }
      return;
    }

    // Set the current timer immediately when the timer starts
    setCurrentTimer(secondsToTimer(remainingSeconds));

    intervalRef.current = setInterval(() => {
      setRemainingSeconds((prevSeconds) => {
        const newSeconds = prevSeconds - 1;
        onTick?.(newSeconds);

        if (newSeconds <= 0) {
          setIsTimerFinished(true);
          setCurrentTimer('00:00');
          clearTimers();
          onTimerEnd?.();
          return 0;
        }

        setCurrentTimer(secondsToTimer(newSeconds));
        return newSeconds;
      });
    }, 1000);

    return () => clearTimers();
  }, [isTimerRunning, remainingSeconds, isTimerFinished, clearTimers, secondsToTimer, onTimerEnd, onTick]);

  // Auto-start timer on mount if enabled
  useEffect(() => {
    if (autoStart && initialSeconds > 0 && !isTimerRunning) {
      // Use setTimeout to ensure this runs after the initial render
      const timer = setTimeout(() => {
        setIsTimerRunning(true);
      }, 0);
      
      return () => clearTimeout(timer);
    }
  }, [autoStart, initialSeconds, isTimerRunning]);

  return {
    currentTimer,
    remainingSeconds,
    isTimerFinished,
    isTimerRunning,
    startTimer,
    pauseTimer,
    resumeTimer,
    resetTimer,
    secondsToTimer,
  };
};