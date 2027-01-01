//@flow
import React, {useMemo, useCallback} from 'react';
import {Util} from 'src/util';
import {PrivateRoutes} from '../../../routes/RoutesList';
import {useSelector} from 'react-redux';
import {
  getUserIsIdAboutToExpire,
  getUserIsIdExpired,
  getUserTierDetails,
  getUserNumberOfDaysBeforeIdExpiry,
} from 'urpay/redux/redux.selectors';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';

type ReturnType = {
  onUpdatePress: () => void,
  showBanner: boolean,
  text?: string,
  buttonLabel?: string,
  isVisitor: boolean,
  showButton: boolean,
  idStatus: {
    textColor: string,
    iconName: string,
    bgColor: string,
  },
};

export const useIdExpiration = (): ReturnType => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {AppStylesV2} = useTheme();

  const isIdExpired = useSelector(getUserIsIdExpired);
  const tierDetails = useSelector(getUserTierDetails);
  const isIdAboutToExpire = useSelector(getUserIsIdAboutToExpire);
  const numberOfDaysBeforeIdExpiry = useSelector(
    getUserNumberOfDaysBeforeIdExpiry
  );
  const isVisitor = tierDetails.code === Util.Constants.TIER_CODES.VISITOR;

  const onUpdatePress = useCallback(
    () => navigation.navigate(PrivateRoutes.DASHBOARD.UPDATE_EXPIRED_ID_KYC),
    [navigation]
  );
  const showBanner = useMemo(() => {
    return (
      (isIdAboutToExpire && numberOfDaysBeforeIdExpiry === 90) || // to show the warning banner that id is about to expire
      isIdExpired || // to show the banner if expired
      (isIdAboutToExpire && numberOfDaysBeforeIdExpiry === 0) // to show the banner if numberOfDays == 0 but the flag was not changed isIdExpired
    );
  }, [isIdAboutToExpire, isIdExpired, numberOfDaysBeforeIdExpiry]);

  const text = useMemo(() => {
    if (
      isIdExpired ||
      (isIdAboutToExpire && numberOfDaysBeforeIdExpiry === 0)
    ) {
      //Your ID has been expired.
      return t('LoginReg.VisaExpired.Hint');
    }

    if (isIdAboutToExpire && numberOfDaysBeforeIdExpiry === 90) {
      //Your ID will expire in 90 days.
      return t('LoginReg.UpdateID.Description', {
        Duration: 90,
      });
    }
  }, [t, isIdExpired, isIdAboutToExpire, numberOfDaysBeforeIdExpiry]);

  const showButton = useMemo(() => {
    if (
      isIdExpired ||
      (isIdAboutToExpire && numberOfDaysBeforeIdExpiry === 0)
    ) {
      return !isVisitor;
    } else {
      return false;
    }
  }, [isIdExpired, isVisitor, isIdAboutToExpire, numberOfDaysBeforeIdExpiry]);

  const idStatus = useMemo(() => {
    const isExpired =
      isIdExpired || (isIdAboutToExpire && numberOfDaysBeforeIdExpiry === 0);
    return {
      textColor: !isExpired
        ? AppStylesV2.content_warning
        : AppStylesV2.content_negative,
      bgColor: !isExpired
        ? AppStylesV2.banner_bg_1
        : AppStylesV2.new_background_color_15,
      iconName: !isExpired ? 'WarningTriangle1' : 'Warning',
    };
  }, [isIdExpired, isIdAboutToExpire, numberOfDaysBeforeIdExpiry, AppStylesV2]);

  return {
    showBanner,
    showButton,
    text,
    onUpdatePress,
    isVisitor: isVisitor,
    idStatus,
  };
};
