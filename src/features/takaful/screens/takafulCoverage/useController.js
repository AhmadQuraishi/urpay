// @flow
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/core';
import moment from 'moment';

import {SetToast} from 'urpay/redux/redux.actions';
import languageUtil from 'urpay/utils/languageUtil';

import API from 'src/api';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';

import {PLAN_DETAILS, PLAN_TYPE} from '../../constants';

const useController = () => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();

  const dispatch = useDispatch();
  const route = useRoute();

  const [selectedPkg, setSelectedPkg] = React.useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isButtonLoading, setIsButtonLoading] = useState(false);
  const [isCrossClicked, setIsCrossClicked] = useState(false);
  const [plans, setPlans] = useState([]);

  const modalRef = useRef();

  const {
    carDetails,
    userDetails,
    haveTrailer,
    trailerValue,
    productCode,
    vehicleInfo,
  } = route.params || {};

  const {expectedVehicleValue, startDate} = carDetails || {};
  const {insuranceRequestId} = userDetails || {};
  const {vehicleId, VehicleInfo} = vehicleInfo || {};

  useEffect(() => {
    getPlans();
  }, []);

  const getPlans = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await API.API_Calls.Takaful.getInsuranceQuotation({
        insuranceRequestId: insuranceRequestId,
        ...(haveTrailer !== 1
          ? {
              // expectedTrailerValue: Number(trailerValue),
              expectedTrailerValue: parseFloat(trailerValue).toFixed(2),
            }
          : null),
        // expectedVehicleValue: Number(expectedVehicleValue),
        expectedVehicleValue: parseFloat(expectedVehicleValue).toFixed(2),
        hasTrailer: haveTrailer == 1 ? false : true,
        policyStartDate: moment(startDate).format('YYYY-MM-DD'),
        repairType: '1',
        vehicleId: vehicleId,
        productCode: '',
      });
      setIsLoading(false);
      if (response.withError === true) {
        throw response;
      } else {
        const planList = (response.body?.quotationDetails || []).map((item) => {
          const {
            quotaionId,
            productCode,
            shortNameEn,
            shortNameAr,
            benefits,
            policyAmount,
            deductibles,
          } = item;

          let benefitsList = [];
          const lowestDeductibleObj =
            Array.isArray(deductibles) && deductibles.length
              ? deductibles.find((item) => item.deductibleAmount === 2000) ||
                null
              : null;

          benefits.forEach((benefit) => {
            const translatedBenefit = languageUtil.GetVariableTranslation({
              en: benefit.benefitNameEn,
              ar: benefit.benefitNameAr,
            });
            benefitsList.push(translatedBenefit);
          });
          return {
            ...item,
            insuranceRequestId: response.body.insuranceRequestId,
            insuredData: response.body.insuredData,
            vehicleInfo: response.body.vehicleInfo,
            drivers: response.body.drivers,
            totalAmount: 22.22,
            topLeftText: languageUtil.GetVariableTranslation({
              en: shortNameEn,
              ar: shortNameAr,
            }),
            topRightText:
              productCode === PLAN_TYPE.TPL
                ? policyAmount
                : lowestDeductibleObj?.policyPremium,
            description: t(PLAN_DETAILS[productCode].desc),
            id: quotaionId,
            PlaneName: productCode,
            benefits: benefitsList,
            benefitsList: item.benefits,
          };
        });
        setPlans(planList);
        return plans;
      }
    } catch (e) {
      setIsLoading(false);
      navigation.goBack();
      console.log('error:', e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  });

  const onSelectPackage = (pkg) => setSelectedPkg(pkg);
  const onBackPress = (crossPressed) => {
    setIsCrossClicked(crossPressed);
    modalRef?.current?.open();
  };

  const onPressNext = useCallback(() => {
    setIsButtonLoading(true)
    navigation.navigate(PrivateRoutes.TAKAFUL.PLANS_CUSTOMIZATION, {
      ...route.params,
      selectedCoverage: selectedPkg,
      productCode: selectedPkg.productCode,
      amount: selectedPkg.topRightText,
    });
    setIsButtonLoading(false)
  }, [navigation, route.params, selectedPkg]);

  return {
    t,
    AppStylesV2,
    selectedPkg,
    isLoading,
    setSelectedPkg,
    setIsLoading,
    isCrossClicked,
    setIsCrossClicked,
    plans,
    setPlans,
    getPlans,
    onSelectPackage,
    onBackPress,
    modalRef,
    onPressNext,
    navigation,
    route,
    isButtonLoading
  };
};
export default useController;
