import {useEffect, useState} from 'react';

function calculateRemaining(targetDate: Date) {
  const now = new Date();
  const diffMs = targetDate.getTime() - now.getTime();

  if (diffMs <= 0) {
    return {total: 0, days: 0, hours: 0, minutes: 0, seconds: 0};
  }

  return {
    total: diffMs,
    days: Math.floor(diffMs / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diffMs / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diffMs / 1000 / 60) % 60),
    seconds: Math.floor((diffMs / 1000) % 60),
  };
}

export function useTimeRemaining(targetDate: Date) {
  const [remainingTime, setRemainingTime] = useState(() =>
    calculateRemaining(targetDate),
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const updated = calculateRemaining(targetDate);
      setRemainingTime(updated);
      if (updated.total <= 0) {
        clearInterval(interval);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return remainingTime;
}
