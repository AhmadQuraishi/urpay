//@flow
import {useEffect, useMemo, useRef, useState} from 'react';
import moment from 'moment';

import type {Props} from './types';

const pad = (num: number) => String(num).padStart(2, '0');

const formatTime = (seconds: number) => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${pad(hrs)} : ${pad(mins)} : ${pad(secs)}`;
};

//$FlowFixMe
export const useController = (props: Props) => {
  const [timeLeft, setTimeLeft] = useState(0);
  const intervalRef = useRef<any>();

  const {prizeExpiryDateTime} = props;

  const duration = useMemo(() => {
    const expiryTime = moment(prizeExpiryDateTime);
    if (expiryTime.isValid()) {
      const remainingTime = moment.duration(
        expiryTime.diff(moment(), 'seconds')
      );
      return Math.max(remainingTime, 0);
    }
    return 0;
  }, [prizeExpiryDateTime]);

  useEffect(() => {
    setTimeLeft(duration);
    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [duration]);

  return {
    formatedTime: formatTime(timeLeft),
  };
};
