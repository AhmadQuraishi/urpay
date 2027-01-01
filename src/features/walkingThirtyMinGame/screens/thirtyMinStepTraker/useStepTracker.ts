// hooks/useWalkingTrackerController.ts

import {
  isStepCountingSupported,
  startStepCounterUpdate,
  stopStepCounterUpdate,
  type StepCountUpdateData,
} from '@dongminyu/react-native-step-counter';
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import AppContext, {WALKING_RESULTS} from 'urpay/utils/AppContext';
import {convertToDecimal, getUserAge, locationNearest} from '../../utils';
import api from 'urpay/api';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useNavigation} from '@react-navigation/core';
import Config from '../../utils/config';
import {useKidAccount} from 'src/features/familyRequests/hooks/useKidAccount';
import {
  getUserDateOfBirth,
  getUserGender,
  getUserNationality,
} from 'urpay/redux/redux.selectors';
import {useSelector} from 'react-redux';
import {PermissionsAndroid, Platform} from 'react-native';
// import {convertToDecimal} from '../utils';

export function useWalkingTrackerController() {
  const data = Config.getInstance().getConfig();
  const TRACKING_DURATION_IN_SEC = (data.durationInMinutes || 30) * 60; // 30 minutes
  const nationality = useSelector(getUserNationality);
  const gender = useSelector(getUserGender);
  const userDateOfBirth = useSelector(getUserDateOfBirth);
  const navigation = useNavigation();
  const {isKidAccount} = useKidAccount();
  const [sessionWalkData, setSessionWalkData] = useState({
    steps: 0,
    calories: 0,
    distance: 0,
  });
  const [speed, setSpeed] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(TRACKING_DURATION_IN_SEC);
  const [error, setError] = useState<string | null>(null);
  // const startTimeRef = useRef<number>(Date.now());
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const endTimeRef = useRef<number>(0);
  const stopWalkingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const timeElapsedInSecRef = useRef<number>(0);
  const isSupportedRef = useRef(false);
  const sessionWalkDataRef = useRef({
    caloriesBurned: sessionWalkData.calories,
    kilometersWalked: sessionWalkData.distance,
    numberOfSteps: sessionWalkData.steps,
  });
  const age = getUserAge(userDateOfBirth);
  const lastRecord = useMemo(() => {
    return (
      AppContext.get(WALKING_RESULTS, true) || {
        timeElapsedInSec: 0,
        steps: 0,
        calories: 0,
        distance: 0,
      }
    );
  }, []);
  async function requestActivityRecognitionPermission() {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACTIVITY_RECOGNITION
        );

        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        navigation.navigate(PrivateRoutes.MAIN_TABS.DASHBOARD_HOME);
        console.warn(err);
        return false;
      }
    } else {
      return true;
    }
  }
  useEffect(() => {
    sessionWalkDataRef.current = {
      caloriesBurned: sessionWalkData.calories,
      kilometersWalked: convertToDecimal(sessionWalkData.distance, 0),
      numberOfSteps: sessionWalkData.steps,
    };
  }, [sessionWalkData]);
  const checkStepCountingSupport = useCallback(async () => {
    try {
      const result = await isStepCountingSupported();
      isSupportedRef.current = result.supported;

      await startTracking();
      await setupStepCounterListeners();
    } catch (e) {
      setError('Failed to initialize step tracking');
      console.error('Step counting error:', e);
    }
  }, []);

  const setupStepCounterListeners = useCallback(async () => {
    try {
      startStepCounterUpdate(new Date(), handleStepUpdate);
    } catch (error) {
      setError('Failed to start step counter');
      console.error('Step counter setup error:', error);
    }
  }, []);

  const calculateSpeed = (): number => {
    //   // const elapsedTimeInSeconds = (Date.now() - startTimeRef.current) / 1000;

    if (!sessionWalkData?.distance || timeElapsedInSecRef.current <= 0)
      return 1;

    //   // const speedInMetersPerSecond =
    //   return sessionWalkData.distance / timeElapsedInSecRef.current;

    //   // const speedInKmPerHour = speedInMetersPerSecond * 3.6;

    //   // const limitedSpeed = Math.min(speedInKmPerHour, 5); // Max 5 km/h
    //   // const roundedSpeed = Math.round(speedInMetersPerSecond / 1.7); // Round to nearest whole number
    //   // return Math.max(1, roundedSpeed); // Ensure it's at least 1
    return Math.min(
      Math.round(sessionWalkData.distance / timeElapsedInSecRef.current / 1.7),
      5
    );
  };

  useEffect(() => {
    // const interval = setInterval(() => {
    // const updatedSpeed = calculateSpeed();
    try {
      setSpeed(calculateSpeed());
    } catch (error) {
      setSpeed(0.1);
    }

    // }, 1000);

    // return () => clearInterval(interval);
  }, [sessionWalkData]);

  function handleStopWalking() {
    if (stopWalkingTimeoutRef.current) {
      clearTimeout(stopWalkingTimeoutRef.current);
      stopWalkingTimeoutRef.current = null;
    }
    stopWalkingTimeoutRef.current = setTimeout(() => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setSpeed(0.1);
      stopWalkingTimeoutRef.current = null;
    }, 10000);
  }

  const handleStepUpdate = useCallback((data: StepCountUpdateData) => {
    if (!timerRef.current) {
      startCountdownTimer();
    }
    const {steps, calories = 0, distance} = lastRecord;

    const newData = {
      steps: convertToDecimal(data?.steps + steps, 2),
      calories: data?.calories
        ? convertToDecimal(data?.calories + calories, 2)
        : convertToDecimal(0.045 * (data?.steps + steps), 2),
      distance: convertToDecimal(data?.distance + distance, 2),
      timeElapsedInSec: timeElapsedInSecRef.current,
    };

    AppContext.put(WALKING_RESULTS, newData, true);
    setSessionWalkData(newData);
    // handleStopWalking();
  }, []);

  const startCountdownTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);

    const updateTimer = () => {
      timeElapsedInSecRef.current = parseInt(
        TRACKING_DURATION_IN_SEC - (endTimeRef.current - Date.now()) / 1000
      );
      setTimeRemaining(
        parseInt(TRACKING_DURATION_IN_SEC - timeElapsedInSecRef.current)
      );
      if (timeElapsedInSecRef.current >= TRACKING_DURATION_IN_SEC) {
        handleTrackingComplete();
      }
    };

    updateTimer();
    timerRef.current = setInterval(updateTimer, 1000);
  }, []);

  const startTracking = useCallback(async () => {
    // const lastRecord = AppContext.get(WALKING_RESULTS, true) || { timeElapsedInSec: 0, steps: 0, calories: 0, distance: 0 };

    // const endTime = Date.now() + (TRACKING_DURATION_IN_SEC - lastRecord.timeElapsedInSec) * 1000;
    // endTimeRef.current = endTime;
    // setSessionWalkData(lastRecord);

    timeElapsedInSecRef.current = lastRecord.timeElapsedInSec;
    endTimeRef.current = parseInt(
      Date.now() +
        (TRACKING_DURATION_IN_SEC - lastRecord.timeElapsedInSec) * 1000
    );
    setTimeRemaining(
      parseInt(TRACKING_DURATION_IN_SEC - lastRecord.timeElapsedInSec)
    );
    setSessionWalkData(lastRecord);
    startCountdownTimer();
  }, []);

  const handleTrackingComplete = useCallback(async () => {
    handleStopTimer();
    sendUserData();
    // onComplete();
  }, []);

  const onBack = useCallback(() => {
    isKidAccount
      ? navigation.navigate('dashboard')
      : navigation.navigate(PrivateRoutes.MAIN_TABS.DASHBOARD_HOME);
  }, []);
  const handleStopTimer = useCallback(async () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    try {
      await stopStepCounterUpdate();
    } catch (error) {
      console.error('Error stopping step counter:', error);
    }
  }, []);

  useEffect(() => {
    checkStepCountingSupport();
    requestActivityRecognitionPermission();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      stopStepCounterUpdate();
    };
  }, []);

  const formattedTime = useMemo(() => {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }, [timeRemaining]);

  const sendUserData = useCallback(async () => {
    try {
      delete sessionWalkDataRef.current.timeElapsedInSec;
      const nearestLocation = AppContext.get('userStartLocation');

      const analyticsUserData = {
        location: nearestLocation?.title?.en?.replace?.(/ /g, '_'),
        nationality,
        gender,
        age,
      };
      const response = await api.API_Calls.TMGame.postUserWalkingData(
        sessionWalkDataRef.current,
        analyticsUserData
      );

      if (response?.withError) {
        console.error(
          'API responded with error:',
          response?.errorMessage || response
        );
        navigation.navigate(
          PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER_BOARD
        );
        // Optionally navigate back or show error toast
        return;
      }

      // Navigate to result screen if successful
      navigation.navigate(
        PrivateRoutes.WALKING_THIRTY_MIN_GAME.WALKING_RESULT_SCREEN
      );
    } catch (error) {
      console.error('Failed to send user walking data:', error);
      // Optionally navigate back or show error toast
      navigation.navigate(
        PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER_BOARD
      );
    }
  }, []);

  return {
    sessionWalkData,
    formattedTime,
    timeRemaining,
    handleStopTimer,
    speed,
    sendUserData,
    onBack,
    error,
  };
}
