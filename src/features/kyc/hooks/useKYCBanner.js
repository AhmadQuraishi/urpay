// @flow
import React from 'react';
import {useNavigation} from '@react-navigation/core';
import {useCallback, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import inRange from 'lodash/inRange';

import {
  getUserDetails,
  getUserTierDetails,
  getUserNumberOfDaysBeforeIdExpiry,
} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';
import {PrivateRoutes} from '../../../routes/RoutesList';
import {useDispatch} from 'react-redux';
import AppContext from 'urpay/utils/AppContext';
import {useTheme} from 'src/Theme/useTheme';

type ReturnType = {
  handleKYCNavigation: () => void,
  showBanner: boolean,
  bannerText?: string,
  buttonLabel?: string,
  kycStatus: {
    textColor: string,
    iconName: string,
    bgColor: string,
  },
};

export const useKYCBanner = (): ReturnType => {
  const tierDetails = useSelector(getUserTierDetails);
  const dispatch = useDispatch();
  const userDetails = AppContext.get(
    Util.Constants.APP_CONTEXT.CONSUMER_DETAILS,
    true
  );
  const numberOfDaysBeforeIdExpiry = useSelector(
    getUserNumberOfDaysBeforeIdExpiry
  );
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {AppStylesV2} = useTheme();

  const {
    isKYCAboutToExpire,
    numberOfDaysBeforeKYCExpiry,
    isIdAboutToExpire,
    isIdExpired,
  } = userDetails || {};

  const handleKYCNavigation = useCallback(() => {
    const isFamilyTier = [
      Util.Constants.TIER_CODES.FAMILY,
      Util.Constants.TIER_CODES.EXTERNAL_FAMILY,
    ].includes(tierDetails.code);

    const targetRoute = isFamilyTier
      ? PrivateRoutes.DASHBOARD.KID_PROFILE_KYC
      : PrivateRoutes.DASHBOARD.MultiStepKyc;

    navigation.navigate(targetRoute, undefined);
  }, [navigation, tierDetails.code]);

  const showIdBanner = useMemo(() => {
    return (
      (isIdAboutToExpire && numberOfDaysBeforeIdExpiry === 90) || // to show the warning banner that id is about to expire
      isIdExpired || // to show the banner if expired
      (isIdAboutToExpire && numberOfDaysBeforeIdExpiry === 0) // to show the banner if numberOfDays == 0 but the flag was not changed isIdExpired
    );
  }, [isIdAboutToExpire, isIdExpired, numberOfDaysBeforeIdExpiry]);

  const showBanner = useMemo(() => {
    if (showIdBanner) {
      return false;
    }
    return !!isKYCAboutToExpire;
  }, [isKYCAboutToExpire, showIdBanner]);

  const bannerText = useMemo(() => {
    if (isKYCAboutToExpire && (numberOfDaysBeforeKYCExpiry || 0) <= 0) {
      return t('LoginReg.VisaExpired.Hint'); //Update your information within 90 days
    }

    if (isKYCAboutToExpire && inRange(numberOfDaysBeforeKYCExpiry, 0, 91)) {
      return t('LoginReg.UpdateInfo.Description', {
        //Update your information within 90 days
        Duration: numberOfDaysBeforeKYCExpiry,
      });
    }
  }, [t, isKYCAboutToExpire, numberOfDaysBeforeKYCExpiry]);

  const buttonLabel = useMemo(() => {
    return t('Update.Button');
  }, [t]);

  const kycStatus = useMemo(() => {
    const isKYCExpiring = isKYCAboutToExpire && numberOfDaysBeforeKYCExpiry > 0;

    return {
      textColor: isKYCExpiring
        ? AppStylesV2.content_warning
        : AppStylesV2.content_negative,
      bgColor: isKYCExpiring
        ? AppStylesV2.banner_bg_1
        : AppStylesV2.new_background_color_15,
      iconName: isKYCExpiring ? 'WarningTriangle1' : 'Warning',
    };
  }, [isKYCAboutToExpire, numberOfDaysBeforeKYCExpiry, AppStylesV2]);

  return {
    showBanner,
    bannerText,
    buttonLabel,
    kycStatus,
    handleKYCNavigation,
  };
};
