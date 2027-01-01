import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/core';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';

import {PrivateRoutes} from 'src/routes/RoutesList';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

import styles from './style';
import {PLAN_TYPE} from '../../constants';
import {cancelPolicyData} from '../../utils';

const useController = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const quitModal = React.useRef();
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const route = useRoute();

  const dispatch = useDispatch();

  const {
    lastQuotationApi,
    customizationFormVlue,
    selectedAdditionalFeatures,
    selectedCoverage,
  } = route.params || {};

  const {shortNameEn, shortNameAr} = selectedCoverage || {};
  const {insuranceRequestId, vehicleInfo, quotaionId, productCode} =
    lastQuotationApi || {};
  const {vehicleId} = vehicleInfo || {};
  const insufficientRef = React.useRef();

  const {activateCheckbox} = route?.params || {};

  const [isActive, setIsActive] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isCrossClicked, setIsCrossClicked] = React.useState(false);
  const [isInSufficient, setIsInSufficient] = React.useState(false);
  const [isDisabled, setIsDisabled] = React.useState(false);
  const [data, setData] = React.useState(null);

  const userWallets = useSelector(getUserWallets);

  const onPressNext = React.useCallback(async () => {
    if (isInSufficient) {
      insufficientRef?.current?.open('top');
    } else {
      navigation.navigate(PrivateRoutes.TAKAFUL.OTP, {
        ...route.params,
        policyData: data,
        totalAmount: data?.transactionDetails?.payableAmount,
      });
    }
  }, [isInSufficient, route, data]);

  const fetchPolicyData = React.useCallback(async () => {
    setIsLoading(true);
    try {
      const benefits = selectedAdditionalFeatures.map((item) => ({
        quotationBenefitId: item.quotationBenefitId,
      }));
      const response = await API.API_Calls.Takaful.takafulPolicyDraft({
        walletNumber: userWallets[0].id,
        insuranceRequestId: insuranceRequestId,
        vehicleId: vehicleId,
        userSelections: {
          quotationId: quotaionId,
          benefits: benefits,
          ...(customizationFormVlue?.deductibleId
            ? {
                deductible: {
                  deductibleId: customizationFormVlue?.deductibleId,
                },
              }
            : null),
        },
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        navigation.goBack();
      } else {
        setIsInSufficient(false);
        setData(response?.body);
      }
    } catch (e) {
      console.log('error:', e);
      if (e.errorCode === 'E430025') {
        setData(e.body);

        setIsInSufficient(true);
      } else {

        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        navigation.goBack();
      }
    } finally {
      setIsLoading(false);
    }
  }, [
    selectedAdditionalFeatures,
    customizationFormVlue,
    userWallets,
    insuranceRequestId,
    vehicleId,
    quotaionId,
    dispatch,
    navigation,
  ]);

  const onCrossPress = React.useCallback(
    (crossPressed) => {
      setIsCrossClicked(crossPressed);
      quitModal?.current?.open();
    },
    [setIsCrossClicked, quitModal]
  );

  const onPressLink = React.useCallback(() => {
    navigation.navigate(PrivateRoutes.TAKAFUL.TERMS, {
      callback: onPressCheckbox,
    });
  }, [navigation, onPressCheckbox]);

  const onPressCheckbox = React.useCallback((flag) => {
    setIsActive(flag);
  }, []);

  const onBackPress = React.useCallback(async () => {
    setIsDisabled(true);
    if (productCode === PLAN_TYPE.COMPREHENSIVE) {
      navigation.navigate(PrivateRoutes.TAKAFUL.CAR_IMAGES, {
        ...route.params,
        cancelData: data,
        from: PrivateRoutes.TAKAFUL.SUMMARY,
      });
      return;
    }
    await setIsCrossClicked(false);
    await cancelPolicyData(data, isCrossClicked, productCode, route);
    setIsDisabled(false);
  }, [
    setIsDisabled,
    productCode,
    navigation,
    route,
    data,
    setIsCrossClicked,
    cancelPolicyData,
    isCrossClicked,
  ]);
  return {
    t,
    AppStylesV2,
    style,
    navigation,
    quitModal,
    dispatch,
    shortNameEn,
    shortNameAr,
    insuranceRequestId,
    vehicleInfo,
    quotaionId,
    productCode,
    vehicleId,
    insufficientRef,
    activateCheckbox,
    isActive,
    setIsActive,
    isLoading,
    setIsLoading,
    isCrossClicked,
    setIsCrossClicked,
    isInSufficient,
    setIsInSufficient,
    onPressNext,
    data,
    setData,
    fetchPolicyData,
    onCrossPress,
    onPressLink,

    onPressCheckbox,
    lastQuotationApi,
    customizationFormVlue,
    selectedAdditionalFeatures,
    selectedCoverage,
    onBackPress,
    route,
    isDisabled,
    setIsDisabled,
  };
};

export default useController;
