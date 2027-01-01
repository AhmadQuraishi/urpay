// @flow

import { useNavigation, useRoute } from '@react-navigation/core';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useTheme } from 'src/Theme/useTheme';

import { useStyle } from 'src/Theme/useStyle';
import { PrivateRoutes } from 'src/routes/RoutesList';
import style from './style';

import { SetToast } from 'urpay/redux/redux.actions';
import API from 'urpay/api';
import moment from 'moment';
import languageUtil from 'urpay/utils/languageUtil';
import { PLAN_DETAILS, PLAN_TYPE } from '../../constants';
import { useIsFocused } from '@react-navigation/native';

const useController = () => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const styles = useStyle(style);

  const dispatch = useDispatch();
  const route = useRoute();

  const {
    selectedCoverage,
    additionalDriverInfo,
    selectedPlane,
    carDetails,
    trailerValue,
    expectedVehicleValue,
    startDate,
    vehicleInfo,
    productCode,
    amount,
    newSelectedAmount,
    driversListChange,
  } = route.params || {};
  const { planName, key } = selectedPlane || {};
  const outsideAgencyOnly = useMemo(() => {
    if (productCode !== PLAN_TYPE.COMPREHENSIVE) {
      return false;
    }
    const currentYear = new Date().getFullYear();
    const age =
      currentYear -
      Number(vehicleInfo?.VehicleInfo?.productionYear || currentYear);
    return age >= 6 && age <= 13;
  }, [productCode, vehicleInfo?.VehicleInfo?.productionYear]);

  const [selectedAmount, setSelectedAmount] = useState(null);
  const [deductibleAmounts, setDeductibleAmounts] = useState([]);
  const [topAmount, setTopAmount] = useState(null);
  const [finalAmount, setFinalAmount] = useState(10);

  const [selectedAdditionalFeatures, setSelectedAdditionalFeatures] = useState(
    []
  );

  const [quotationResponse, setQuotationResponse] = useState(null);

  const [driversList, setDriverList] = useState([]);
  const [isDriverLoading, setIsDriverLoading] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(true);
  const [isAmountLoading, setIsAmountLoading] = useState(true);

  const [selectedRepairType, setActiveRepairType] = useState(0);
  const activeRepairType = outsideAgencyOnly ? 1 : selectedRepairType;
  const [selectedCoveragess, setSelectedCoveragess] = useState(null);

  const {
    topLeftText: pkgName,
    benefitsList,
    insuranceRequestId,
  } = selectedCoverage || {};

  useEffect(() => {
    if (!additionalDriverInfo) {
      return;
    }

    setDriverList(additionalDriverInfo);
  }, [additionalDriverInfo, getDrivers]);

  useEffect(() => {
    const totalAmount = selectedAdditionalFeatures.reduce(
      (sum, item) => sum + item?.amount,
      0
    );
    setFinalAmount(topAmount + totalAmount);
  }, [topAmount]);

  const getPlans = useCallback(
    async (repairType, planeAmount) => {
      setIsLoading(true);

      try {
        const response = await API.API_Calls.Takaful.getInsuranceQuotation({
          insuranceRequestId: insuranceRequestId,
          ...(carDetails.haveTrailer !== 1
            ? {
                expectedTrailerValue: trailerValue
                  ? parseFloat(trailerValue).toFixed(2)
                  : '0.00',
              }
            : null),
          expectedVehicleValue: expectedVehicleValue
            ? parseFloat(expectedVehicleValue).toFixed(2)
            : '0.00',
          hasTrailer: carDetails.haveTrailer == 1 ? false : true,
          policyStartDate: moment(startDate).format('YYYY-MM-DD'),
          productCode: productCode,
          repairType:
            outsideAgencyOnly || productCode !== PLAN_TYPE.COMPREHENSIVE
              ? '2'
              : repairType
              ? repairType == 0
                ? '1'
                : '2'
              : '1',
          vehicleId: vehicleInfo.vehicleId,
        });

        if (response.withError === true) {
          throw response;
        } else {
          const planList = (response.body?.quotationDetails || []).map(
            (item) => {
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
                  ? deductibles.reduce((min, current) =>
                      current.deductibleAmount < min.deductibleAmount
                        ? current
                        : min
                    )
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
                  productCode == PLAN_TYPE.TPL
                    ? policyAmount
                    : lowestDeductibleObj?.deductibleAmount,
                description: t(PLAN_DETAILS[productCode].desc),
                id: quotaionId,
                PlaneName: productCode,
                benefits: benefitsList,
                benefitsList: item.benefits,
              };
            }
          );

          await setIsAmountLoading(true);
          await setIsSubmitting(true);
          setQuotationResponse(planList);
          const driversLength = planList?.[0]?.drivers;

          if (planeAmount && productCode) {
            const amount = await planList?.[0]?.deductibles?.find(
              (item) => item.deductibleAmount == planeAmount
            );
            setTopAmount(
              productCode == PLAN_TYPE.TPL
                ? planList?.[0]?.quotationDetails?.policyAmount
                : amount?.policyPremium
            );

            // setSelectedAmount(planeAmount);
          }
          if (driversLength?.length >= 1) {
            filteredDriversList(driversLength);
          }

          await setIsAmountLoading(false);
          await setIsSubmitting(false);
          return { planList };
        }
      } catch (e) {
        console.log('error:', e);

        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      } finally {
        setIsLoading(false);
      }
    },
    [
      selectedAmount,
      deductibleAmounts.onSelect,
      topAmount,
      driversList,
      outsideAgencyOnly,
    ]
  );

  const mergeDrivers = (newDrivers, existingDrivers = [], merge = true) => {
    const existingPOIs = existingDrivers.map((d) => d.poiNumber);
    const filtered = newDrivers.filter(
      (d) => !existingPOIs.includes(d.poiNumber)
    );
    return merge ? [...existingDrivers, ...filtered] : filtered;
  };

  const filteredDriversList = (drivers, merge = true) => {
    const filteredDrivers = drivers.filter((driver) => !driver.isPolicyHolder);
    if (filteredDrivers.length == 0) {
      setDriverList([]);
    }
    setDriverList((prev) => mergeDrivers(filteredDrivers, prev, merge));

    return filteredDrivers;
  };
  const getDrivers = useCallback(
    async (activeRepairType, planeSelectedAmount, { merge = true } = {}) => {
      const updatedPlans = await getPlans(
        activeRepairType,
        planeSelectedAmount
      );

      const s = await updatedPlans?.planList?.[0]?.deductibles.find(
        (d) => d.deductibleAmount == planeSelectedAmount
      );
      setIsAmountLoading(true);
      setTopAmount(
        s?.policyPremium ?? updatedPlans?.planList?.[0]?.policyAmount
      );
      setIsAmountLoading(false);

      const drivers = updatedPlans?.planList?.[0]?.drivers || [];
      const filteredDrivers = drivers.filter(
        (driver) => !driver.isPolicyHolder
      );
      if (filteredDrivers.length == 0) {
        setDriverList([]);
      }
      setDriverList((prev) => mergeDrivers(filteredDrivers, prev, merge));

      return filteredDrivers;
    },
    [quotationResponse]
  );
  useEffect(() => {
    const updateDeductiblesAndDrivers = async () => {
      let selectedValue;

      if (driversListChange) {
        setIsDriverLoading(true);
        await getDrivers(
          activeRepairType,
          newSelectedAmount?.deductibleAmount || selectedAmount?.value
        );
        setIsDriverLoading(false);
      }

      const deductibleOptions =
        (await quotationResponse?.[0]?.deductibles?.map((item) => ({
          label: `${item?.deductibleAmount} ${t('general.sar')}`,
          value: item?.deductibleAmount,
          amount: item?.policyPremium,
        }))) || [];

      setDeductibleAmounts(deductibleOptions);

      selectedValue =
        newSelectedAmount?.policyPremium ??
        selectedAmount ??
        selectedAmount?.policyPremium ??
        selectedAmount?.amount ??
        2000;

      const defaultOption =
        deductibleOptions.find((item) => item.value === selectedValue) ||
        deductibleOptions.find((item) => item.value === 2000);

      if (topAmount == null) {
        setTopAmount(defaultOption?.amount ?? selectedCoveragess?.policyAmount);
        setSelectedAmount(defaultOption);
      }
    };
    updateDeductiblesAndDrivers();
  }, [
    selectedCoveragess,
    // additionalDriverInfo,
    driversListChange,
    activeRepairType,
    newSelectedAmount,
    // quotationResponse,
  ]);

  const onAddFeature = useCallback(
    (val) => {
      const isFeatureExists = selectedAdditionalFeatures.some(
        (feature) => feature?.benefitCode === val?.benefitCode
      );

      if (isFeatureExists) {
        const updatedFeatures = selectedAdditionalFeatures.filter(
          (feature) => feature.benefitCode !== val.benefitCode
        );
        setSelectedAdditionalFeatures(updatedFeatures);

        setFinalAmount(finalAmount - val.amount);
      } else {
        setSelectedAdditionalFeatures([...selectedAdditionalFeatures, val]);
        setFinalAmount(finalAmount + val.amount);
      }
    },
    [selectedAdditionalFeatures, finalAmount]
  );

  const onSelect = useCallback(
    async (val) => {
      const selectedDeductible = await quotationResponse?.[0]?.deductibles.find(
        (item) => item.deductibleAmount == val
      );
      setTopAmount(selectedDeductible?.policyPremium);
      setSelectedAmount(selectedDeductible);
    },
    [deductibleAmounts, quotationResponse]
  );

  const onPressNext = useCallback(
    async (val, response) => {
      const lastQuotationList = await getPlans(activeRepairType);
      const deductibleAmountToFind =
        selectedAmount?.value ?? selectedAmount?.deductibleAmount ?? 2000;

      const result = lastQuotationList?.planList?.[0]?.deductibles?.find(
        (item) => item.deductibleAmount === deductibleAmountToFind
      );

      const benefitCodes = selectedAdditionalFeatures.map(
        (item) => item.benefitCode
      );

      const filteredBenefits =
        lastQuotationList?.planList?.[0]?.benefitsList?.filter((item) =>
          benefitCodes.includes(item.benefitCode)
        );
      setIsSubmitting(true);
      if (productCode == PLAN_TYPE.COMPREHENSIVE) {
        navigation.navigate(PrivateRoutes.TAKAFUL.CAR_IMAGES, {
          ...route.params,
          selectedAdditionalFeatures: filteredBenefits,
          customizationFormVlue: result,
          lastQuotationApi: lastQuotationList?.planList?.[0],
          from: PrivateRoutes.TAKAFUL.PLANS_CUSTOMIZATION,
        });
      } else {
        navigation.navigate(PrivateRoutes.TAKAFUL.SUMMARY, {
          ...route.params,
          selectedAdditionalFeatures: filteredBenefits,
          customizationFormVlue:
            productCode == PLAN_TYPE.WIFI_SMART ? result : null,
          lastQuotationApi: lastQuotationList?.planList?.[0],
        });
      }
      setIsSubmitting(false);
    },
    [
      quotationResponse,
      selectedAmount,
      productCode,
      selectedAdditionalFeatures,
      activeRepairType,
    ]
  );

  const tabs = useMemo(() => {
    const result = [];

    if (productCode !== PLAN_TYPE.WIFI_SMART && !outsideAgencyOnly) {
      result.push({ text: t('Dealership.Tab') });
    }

    result.push({ text: t('LocalWorkshop.Tab') });

    return result;
  }, [t, productCode, outsideAgencyOnly]);

  return {
    t,
    AppStylesV2,
    styles,
    onAddFeature,
    onPressNext,
    onSelect,
    selectedAmount,
    setSelectedAmount,
    selectedAdditionalFeatures,
    setSelectedAdditionalFeatures,
    deductibleAmounts,
    setDeductibleAmounts,
    driversList,
    setDriverList,
    finalAmount,
    setFinalAmount,
    pkgName,
    amount,
    productCode,
    benefitsList,
    selectedCoverage,
    additionalDriverInfo,
    selectedPlane,
    planName,
    key,
    dispatch,
    route,
    tabs,
    activeRepairType,
    setActiveRepairType,
    outsideAgencyOnly,
    topAmount,
    setTopAmount,
    getDrivers,
    navigation,
    getPlans,
    isLoading,
    isSubmitting,
    quotationResponse,
    isAmountLoading,
    selectedCoveragess,
    setSelectedCoveragess,
    isDriverLoading,
  };
};
export default useController;
