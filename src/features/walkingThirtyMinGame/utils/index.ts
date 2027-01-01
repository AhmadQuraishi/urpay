import {findNearest, getDistance} from 'geolib';
import moment from 'moment';
import Config from './config';
import api from 'urpay/api';

export const convertToDecimal = (
  number: number | string,
  decimal: number
): number => {
  try {
    const parsedNumber =
      typeof number === 'string' ? parseFloat(number) : number;
    return Number(parsedNumber?.toFixed?.(decimal) || 0);
  } catch (error) {
    return 0;
  }
};

export const getUserAge = (date) => {
  return moment.utc().diff(date, 'years');
};

export const locationNearest = () => {
  const gameConfig = Config.getInstance().getConfig();
  const nearestLocation = findNearest(
    {
      latitude: api.headerData.lat,
      longitude: api.headerData.long,
    },
    gameConfig.locations
  );
  const distance = getDistance(
    {
      latitude: api.headerData.lat,
      longitude: api.headerData.long,
    },
    {
      latitude: nearestLocation.latitude,
      longitude: nearestLocation.longitude,
    }
  );
  return {distance, nearestLocation};
};

export const calculateStepsAndCalories = (distanceMeters, weightKg = 70) => {
  const stepLength = 0.76; // meters per step (from your data)
  const steps = distanceMeters / stepLength;
  const calories = steps * 0.045 * (weightKg / 70);
  return {
    steps: Math.round(steps),
    calories: Math.round(calories),
  };
};
