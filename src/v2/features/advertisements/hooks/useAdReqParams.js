import getTestId from 'urpay/utils/getTestId';
import {useSelector} from 'react-redux';
import {getModel} from 'react-native-device-info';
import i18n from 'i18next';
import {Platform, useWindowDimensions} from 'react-native';
import {useMemo} from 'react';
import {
  getUserLatitude,
  getUserLongitude,
  getUserDateOfBirth,
  getUserGender,
  getUserTierCode,
  getUserNationality,
  getUserIncomeRange,
  getUserJobCategory,
  getUserBasicIncomeSource,
  getUserEmploymentStatus,
} from 'src/redux/redux.selectors';
import {Util} from 'src/util';
import moment from 'moment';
import {AppStylesV2} from 'src/AppV2.style';
import AppContext, {
  CARD_PRODUCT_CODES,
  IS_FIRST_TIME,
} from 'urpay/utils/AppContext';
const useAdReqParams = ({screenName, marginSize, ratioValue, limit = 1}) => {
  const latitude = useSelector(getUserLatitude);
  const longitude = useSelector(getUserLongitude);
  const userDateOfBirth = useSelector(getUserDateOfBirth);
  const gender = useSelector(getUserGender);
  const tier = useSelector(getUserTierCode);
  const nationality = useSelector(getUserNationality);
  const incomeRange = useSelector(getUserIncomeRange);
  const jobCategory = useSelector(getUserJobCategory);
  const salarySource = useSelector(getUserBasicIncomeSource);
  const userEmploymentStatus = useSelector(getUserEmploymentStatus);
  const theme = AppStylesV2.isDark
    ? Util.Constants.THEME.DARK
    : Util.Constants.THEME.LIGHT;
  const language = i18n.language;
  const operationSystem = Platform.OS;
  const operationSystemVersion = Platform.Version;
  const deviceModel = getModel();
  const {width} = Util.Functions.GetDeviceDimensions();
  const {scale} = useWindowDimensions();
  const age = moment.utc().diff(userDateOfBirth, 'years');
  const cards = AppContext.get(CARD_PRODUCT_CODES, true);
  const isFirstTime = AppContext.get(IS_FIRST_TIME, true);
  const requestData = useMemo(() => {
    const bannerWidth = width - (marginSize || 32);
    const bannerHeight = bannerWidth / (ratioValue || 2.2);

    return {
      latitude,
      longitude,
      width: bannerWidth,
      height: bannerHeight,
      age,
      language,
      operationSystem,
      operationSystemVersion,
      deviceModel,
      screenName,
      scale,
      gender,
      tier,
      limit,
      nationality,
      incomeRange,
      jobCategory,
      userEmploymentStatus,
      salarySource,
      theme,
      cards,
      isFirstTime,
    };
  }, [language, operationSystem, operationSystemVersion, deviceModel]);

  return requestData;
};

export default useAdReqParams;
