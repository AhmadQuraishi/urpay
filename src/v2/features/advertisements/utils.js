import getTestId from 'urpay/utils/getTestId';
import API from 'src/v2/features/advertisements/api';
import {
  getAnalytics,
  logEvent as firebaseLogEvent,
} from '@react-native-firebase/analytics';
import Constant from 'src/v2/features/advertisements/constant';

const analyticsInstance = getAnalytics();

export const stringifyQueryParams = (params) => {
  return Object.keys(params)
    .filter((key) => params[key] !== undefined)
    .map(
      (key) => encodeURIComponent(key) + '=' + encodeURIComponent(params[key])
    )
    .join('&');
};

export const fetchAdDetails = async ({queryKey}) => {
  const [_, params] = queryKey;
  return API.getAds(params);
};

export const logEvent = async (event, data) => {
  await firebaseLogEvent(analyticsInstance, event, {
    ad_id: data?.ad_id,
    campaign_id: data?.campaign_id,
    ad_name: data?.ad_name,
  });
};
