//@flow
import {useMemo, useCallback} from 'react';
import {useSelector} from 'react-redux';
import {getUserTierDetails} from 'urpay/redux/redux.selectors';
import {PrivateRoutes} from '../../../routes/RoutesList';
import {Util} from 'src/util';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import type {FamilyMemberType} from '../../../api/family.types';
import {useTheme} from 'src/Theme/useTheme';

type ReturnType = {
  onUpdatePress: () => void,
  showBanner: boolean,
  text?: string,
  buttonLabel?: string,
  isVisitor: boolean,
  showButton?: boolean,
  idStatus: Object,
};

export const useKidIdExpiration = (
  kidDetails: FamilyMemberType
): ReturnType => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {AppStylesV2} = useTheme();

  const tierDetails = useSelector(getUserTierDetails);
  const isVisitor = tierDetails.code === Util.Constants.TIER_CODES.VISITOR;
  const {
    isIdExpired,
    isIdAboutToExpire,
    numberOfDaysBeforeIdExpiry,
    isIdRenewalEnabled,
    numberOfDaysBeforeKYCExpiry,
  } =
    {
      ...kidDetails,
      // isIdExpired: true,
      // isIdAboutToExpire: true,
      // numberOfDaysBeforeIdExpiry: 90,
      // isIdRenewalEnabled: false,
    } || {};
  const onUpdatePress = useCallback(
    () =>
      navigation.navigate(PrivateRoutes.DASHBOARD.UPDATE_EXPIRED_ID_KYC, {
        isIdRenewalEnabled,
        kidDetails,
      }),
    [navigation, isIdRenewalEnabled, kidDetails]
  );

  const showBanner = useMemo(() => {
    return (
      (isIdAboutToExpire &&
        (numberOfDaysBeforeIdExpiry === 90 ||
          numberOfDaysBeforeIdExpiry === 0)) ||
      isIdExpired
    );
  }, [isIdAboutToExpire, isIdExpired, numberOfDaysBeforeIdExpiry]);

  const isIdExpiredOrCritical = useMemo(() => {
    return (
      isIdExpired || (isIdAboutToExpire && numberOfDaysBeforeIdExpiry === 0)
    );
  }, [isIdExpired, isIdAboutToExpire, numberOfDaysBeforeIdExpiry]);

  const text = useMemo(() => {
    if (isIdExpiredOrCritical) {
      // Your Kid ID has been expired.
      return t('LoginReg.IdExpired.Description');
    }
    if (isIdAboutToExpire && numberOfDaysBeforeIdExpiry === 90) {
      // Update your Kid ID within 90 days.
      return t('LoginReg.Kidnfo.Description', {Duration: 90});
    }
  }, [t, isIdExpiredOrCritical, isIdAboutToExpire, numberOfDaysBeforeIdExpiry]);

  const buttonLabel = useMemo(() => {
    if (isIdExpiredOrCritical) {
      return t('Update.Button');
    }
  }, [t, isIdExpiredOrCritical]);

  const showButton = useMemo(() => {
    return isIdExpiredOrCritical && !isVisitor;
  }, [isIdExpiredOrCritical, isVisitor]);

  const idStatus = useMemo(() => {
    const textColor = isIdExpiredOrCritical
      ? AppStylesV2.content_negative
      : AppStylesV2.content_warning;
    const bgColor = isIdExpiredOrCritical
      ? AppStylesV2.new_background_color_15
      : AppStylesV2.banner_bg_1;
    const iconName = isIdExpiredOrCritical ? 'Warning' : 'WarningTriangle1';
    return {textColor, bgColor, iconName};
  }, [isIdExpiredOrCritical, AppStylesV2]);

  return {
    showBanner,
    idStatus,
    showButton,
    text,
    buttonLabel,
    onUpdatePress,
    isVisitor,
  };
};
