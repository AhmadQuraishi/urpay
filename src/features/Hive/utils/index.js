import { Platform } from 'react-native';
import { toCheckIfHaveSurveyWithParams } from '@hivecfm/react-native-hivecfm/src';
import { getReadableVersion, getUniqueIdSync } from 'react-native-device-info';
import Env from 'urpay/env';
import API from '../../../api';
import { Util } from 'urpay/utils/index';

export function getDeviceName() {
  return `${Platform.OS} v${Platform.Version}`;
}

const getLanguage = (data) => {
  try {
    const currLang = data.lang;
    if (['AR', 'EN'].includes(currLang?.toLocaleUpperCase())) {
      return currLang;
    }
  } catch (error) {}

  return 'EN';
};

export const getCustomHeaderForHive = () => {
  return [
    { header: 'X-Client-Id', value: Env.X_HIVE_CLIENT_ID },
    {
      header: 'X-Client-Secret',
      value: Env.X_HIVE_CLIENT_SECRETE,
    },
    {
      header: 'X-Device-Id',
      value: getUniqueIdSync(),
    },
    {
      header: 'X-Device-Name',
      value: getDeviceName(),
    },
    {
      header: 'X-Device-Platform',
      value: Platform.OS === 'ios' ? 'IOS' : 'Android',
    },
    {
      header: 'X-Session-Language',
      value: getLanguage(API.headerData),
    },
    {
      header: 'X-App-Version',
      value: getReadableVersion(),
    },
    {
      header: 'X-Security-Token',
      value: API.headerData.securityToken,
    },
    {
      header: 'X-Session-Id',
      value: API.headerData.sessionId,
    },
    {
      header: 'X-Latitude',
      value: API.headerData.lat,
    },
    {
      header: 'X-Longitude',
      value: API.headerData.long,
    },
    {
      header: 'X-Principle-Id',
      value: API.headerData.principleId,
    },
    {
      header: 'X-Device-Token',
      value: API.headerData.deviceToken,
    },
  ];
};

export const checkIsUserHasNPSSurvey = async (
  userId,
  language,
  dispositionCodes = [],
  interactionID
) => {
  const hiveConfig = Util.RemoteConfig.getHiveConfig();
  const hiveProps = {
    baseUrl: `${Env.SURVEY_BASE_URL}/api/`,
    generateTokenURL: HIVE_SURVEY_END_POINTS.GenerateTokenURL,
    getRelevantSurveyURL: HIVE_SURVEY_END_POINTS.GetRelevantSurveyURL,
    getSurveyByInvitationURL: HIVE_SURVEY_END_POINTS.GetSurveyByInvitationURL,
    saveResponseURL: HIVE_SURVEY_END_POINTS.SaveResponseURL,
    username: hiveConfig?.username,
    password: hiveConfig?.password,
    language: language,
    xIBMClientId: Env.X_HIVE_CLIENT_ID,
    xIBMClientSecret: Env.X_HIVE_CLIENT_SECRETE,
    customerName: 'mobileuser',
    channel: 'Mobile',
    dispositionCodes: dispositionCodes,
    customHeaders: getCustomHeaderForHive(),
    customerCIC: userId,
    interactionID: interactionID,
  };
  const hasSurvey = await toCheckIfHaveSurveyWithParams(hiveProps);

  return hasSurvey;
};

export const isNPSHiveSurveyEnabledForDashboard = () => {
  const today = new Date();
  const date = today.getDate();
  const isDateAbove3 = date > 3;
  const isHiveEnabled = Util.Functions.IsItemEntitled(
    Util.Constants.ITEM_ENTITLEMENTS.HIVE_SURVEY
  ).entitled;

  return isHiveEnabled && isDateAbove3;
};

export const HIVE_SURVEY_END_POINTS = {
  GenerateTokenURL: 'Authentication/GenerateToken',
  GetRelevantSurveyURL: 'Survey/GetRelevantWebSurvey',
  GetSurveyByInvitationURL: 'Survey/GetSurveyByInvitation',
  SaveResponseURL: 'CustomerSurvey/SaveWebSurveyResponse',
};

export const filterResponse = (response) => {
  if (!response) {
    return null;
  }
  // const splitResponse = response?.split(' ');
  const [_, status, __, ...responseObjectStrParts] = response.split(' ');
  // const status = splitResponse?.[1];
  if (status !== '200') {
    return null;
  }
  try {
    const responseObjectStr = responseObjectStrParts.join(' ');
    const responseObj = JSON.parse(responseObjectStr);
    return responseObj?.QuestionResponses || null;
  } catch (error) {
    // console.error('Error parsing response:', error);
    return null; // Handle JSON parsing errors
  }
};
