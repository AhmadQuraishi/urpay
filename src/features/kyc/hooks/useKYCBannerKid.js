// @flow
import React from 'react';
import {useNavigation} from '@react-navigation/core';
import {useCallback, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import inRange from 'lodash/inRange';
import {PrivateRoutes} from '../../../routes/RoutesList';
import type {FamilyMemberType} from '../../../api/family.types';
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

export const useKYCBannerKid = (kidDetails?: FamilyMemberType): ReturnType => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {AppStylesV2} = useTheme();

  const handleKYCNavigation = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.PROFILE_KYC, {
      kidDetails,
    });
  }, [navigation, kidDetails]);

  const {
    isKYCAboutToExpire,
    numberOfDaysBeforeKYCExpiry,
    numberOfDaysBeforeIdExpiry,
    isIdExpired,
    isIdAboutToExpire,
  } = kidDetails || {};

  const showIdBanner = useMemo(() => {
    return (
      (isIdAboutToExpire &&
        (numberOfDaysBeforeIdExpiry === 90 ||
          numberOfDaysBeforeIdExpiry === 0)) ||
      isIdExpired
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
      return t('LoginReg.KidExpired.Description'); //Your Kid information has been expired.
    }

    if (isKYCAboutToExpire && inRange(numberOfDaysBeforeKYCExpiry, 0, 91)) {
      return t('LoginReg.KidUpdate.Description', {
        //Update your kid information within 90 days
        Duration: numberOfDaysBeforeKYCExpiry,
      });
    }
  }, [t, numberOfDaysBeforeKYCExpiry, isKYCAboutToExpire]);

  const buttonLabel = useMemo(() => {
    return t('Update.Button');
  }, [t]);

  const kycStatus = useMemo(() => {
    const isKYCExpiring =
      isKYCAboutToExpire && (numberOfDaysBeforeKYCExpiry || 0) > 0;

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
