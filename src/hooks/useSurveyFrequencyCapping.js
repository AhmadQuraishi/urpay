import {useEffect, useState} from 'react';
import AppContext from 'urpay/utils/AppContext';
import {Util} from '../util';
import {isNPSHiveSurveyEnabledForDashboard} from 'src/features/Hive/utils';

const useSurveyFrequencyCapping = (featureName, isUserActive) => {
  const hiveConfig = Util.RemoteConfig.getHiveConfig();
  const [isHiveEnabled, setIsHiveEnabled] = useState(false);
  const timeValue = hiveConfig?.frequencyCapping?.value;
  const timeUnit = hiveConfig?.frequencyCapping?.duration;
  const isHiveActive = isNPSHiveSurveyEnabledForDashboard();

  // Function to convert time value to milliseconds
  const convertToMilliseconds = (value, unit) => {
    switch (unit) {
      case 'day':
      case 'days':
        return value * 24 * 60 * 60 * 1000; // Convert days to milliseconds
      case 'hour':
      case 'hours':
        return value * 60 * 60 * 1000; // Convert hours to milliseconds
      case 'minute':
      case 'minutes':
        return value * 60 * 1000; // Convert minutes to milliseconds
      default:
        return value; // Assume value is in milliseconds if no valid unit is provided
    }
  };

  const timeFrame = convertToMilliseconds(timeValue, timeUnit);

  useEffect(() => {
    const checkFrequency = async () => {
      const lastUsage = AppContext.get(`${featureName}-lastUsage`, true);
      const currentTime = new Date().getTime();
      // Reset if the time frame has passed
      if (!lastUsage && isUserActive && isHiveActive) {
        setIsHiveEnabled(true);
        AppContext.put(
          `${featureName}-lastUsage`,
          currentTime.toString(),
          true
        );
      } else if (
        lastUsage &&
        currentTime - lastUsage > timeFrame &&
        isUserActive &&
        isHiveActive
      ) {
        AppContext.put(
          `${featureName}-lastUsage`,
          currentTime.toString(),
          true
        );
        setIsHiveEnabled(true);
      } else {
        setIsHiveEnabled(false);
      }
    };

    checkFrequency();
  }, [timeFrame, featureName]);

  const closeFeature = async () => {
    setIsHiveEnabled(false);
  };

  return {isHiveEnabled, closeFeature};
};

export default useSurveyFrequencyCapping;
