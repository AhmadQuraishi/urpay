import * as React from 'react';
import {useCallback, useMemo} from 'react';
import {BackHandler, ScrollView, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useFocusEffect, useIsFocused} from '@react-navigation/core';

import languageUtil from 'urpay/utils/languageUtil';

import {PageSpace} from 'src/components';
import Button from 'src/components/ButtonV2';
import InsufficientBalanceModal from 'src/components/InsufficientBalanceModal';
import {SummeryPageWrapper} from 'src/components/summaryWrapper';
import {TermsConfirmation} from 'src/features/sadad/components';
import ConfirmationHeader from 'src/features/sadad/components/confirmationHeader';

import {RequestDetailsSection} from './components/requestDetailsSection';
import useController from './useController';
import BackHandlerPopup from '../../components/backHandlerPopup';
import {PLAN_TYPE} from '../../constants';
import {cancelPolicyData, resetVehicleImages} from '../../utils';
import {Loader} from 'src/components/Loader';
import { useSelector } from 'react-redux';
import { getUserAvailableBalance } from 'urpay/redux/redux.selectors';

export const TakafulSummary = () => {
  const {
    t,
    AppStylesV2,
    style,
    navigation,
    quitModal,
    shortNameEn,
    shortNameAr,
    productCode,
    insufficientRef,
    activateCheckbox,
    isActive,
    setIsActive,
    isLoading,
    isCrossClicked,
    setIsCrossClicked,
    onPressNext,
    data,
    fetchPolicyData,
    onCrossPress,
    onPressLink,
    onPressCheckbox,
    onBackPress,
    route,
    isDisabled,
    setIsDisabled,
    isInSufficient,
  } = useController();

  const {bottom} = useSafeAreaInsets();
  const availableBalance = useSelector(getUserAvailableBalance)

  const isFocused = useIsFocused();

  React.useEffect(() => {
    if (isFocused) {
      fetchPolicyData();
    }
  }, [availableBalance,isFocused]);

  useFocusEffect(
    useCallback(() => {
      const onPress = () => {
        onBackPress();

        return true; // Prevent default behavior
      };
      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onPress
      );
      return () => subscription.remove();
    }, [onBackPress])
  );

  React.useEffect(() => {
    setIsActive(activateCheckbox);
  }, [activateCheckbox]);

  const insuredDetails = useMemo(
    () => [
      {
        label: t('Takaful.ConfirmCar.Label1'),
        value: data?.insuredData?.poiNumber,
      },
      {label: 'line', value: ''},
      {
        label: t('Takaful.ConfirmCar.Label2'),
        value: languageUtil.GetVariableTranslation({
          en: data?.insuredData?.fullNameEn,
          ar: data?.insuredData?.fullNameAr,
        }),
      },
      {label: 'line', value: ''},
      {
        label: t('Takaful.ConfirmCar.Label4'),
        value: data?.insuredData?.dateOfBirthGregorian,
      },
      {label: 'line', value: ''},
      {
        label: t('Takaful.InsuDetail.Label4'),
        value: data?.insuredData?.email,
      },
    ],
    [data, t]
  );

  const vehicleDetails = useMemo(
    () => [
      {
        label: t('Takaful.ConfirmCar.Label5'),
        value: data?.vehicleInfo?.vehicleMakerDescription,
      },
      {label: 'line', value: ''},
      {
        label: t('Takaful.ConfirmCar.Label6'),
        value: data?.vehicleInfo?.sequenceNumber,
      },
    ],
    [t, data?.vehicleInfo]
  );

  const driversDetails = useMemo(
    () =>
      data?.drivers?.flatMap((driver) => [
        {label: t('Takaful.ConfirmCar.Label1'), value: driver.poiNumber},
        {
          label: t('Takaful.ConfirmCar.Label2'),
          value: languageUtil.GetVariableTranslation({
            en: driver.fullNameEn,
            ar: driver.fullNameAr,
          }),
        },
        {
          label: t('Takaful.ConfirmCar.Label3'),
          value: driver.dateOfBirthGregorian,
        },
      ]),
    [data?.drivers, t]
  );

  const planDetails = useMemo(
    () => [
      {
        label: t('Takaful.ConfirmCar.Label7'),
        value: languageUtil.GetVariableTranslation({
          en: shortNameEn,
          ar: shortNameAr,
        }),
      },
    ],
    [shortNameAr, shortNameEn, t]
  );

  const paymentDetails = useMemo(
    () => [
      {
        label: t('Takaful.ConfirmCar.Label8'),
        value: data?.transactionDetails?.fullAmount,
        currency: t('general.sar'),
        type: 'amount',
      },
      {label: 'line', value: ''},
      {
        label: t('Takaful.ConfirmCar.Label9'),
        value: data?.transactionDetails?.discountAmount,
        currency: t('general.sar'),
        type: 'amount',
      },
      {label: 'line', value: ''},
      {
        label: t('Takaful.ConfirmCar.Label10'),
        value: data?.transactionDetails?.payableAmount,
        currency: t('general.sar'),
        type: 'amount',
      },
    ],
    [data, t]
  );

  return (
    <SummeryPageWrapper isScrollable={false}>
      <ConfirmationHeader
        amount={data?.transactionDetails?.payableAmount}
        title={t('Esim.EsimSum.Label1')}
        // onBackPress={onBackPress}
        withHeaderLeftIcon={false}
        onCrossPress={() => onCrossPress(true)}
        loading={isLoading}
        leftIcon={{
          icon: 'ArrowLeft',
          action: onBackPress,
          fill: AppStylesV2.background_light,
          disabled: isDisabled,
        }}
      />
      <View style={style.container}>
        {!isLoading ? (
          <>
            <ScrollView contentContainerStyle={style.scrollView}>
              <RequestDetailsSection
                title={t('Takaful.ConfirmCar.Title1')}
                data={insuredDetails}
              />
              <PageSpace size={16} />

              <RequestDetailsSection
                title={t('Takaful.ConfirmCar.Title2')}
                data={vehicleDetails}
              />
              {driversDetails?.length > 0 && (
                <>
                  <PageSpace size={16} />
                  <RequestDetailsSection
                    title={t('Takaful.ConfirmCar.Title3')}
                    data={driversDetails}
                  />
                </>
              )}

              <PageSpace size={16} />
              <RequestDetailsSection
                title={t('Takaful.ConfirmCar.Title4')}
                data={planDetails}
              />
              <PageSpace size={16} />
              <RequestDetailsSection
                title={t('Takaful.ConfirmCar.Title5')}
                data={paymentDetails}
              />
              <PageSpace size={16} />

              <BackHandlerPopup
                modalRef={quitModal}
                crossPress={isCrossClicked}
                setIsCrossClicked={setIsCrossClicked}
                onCrossPress={async () => {
                  setIsDisabled(true);
                  if (productCode === PLAN_TYPE.COMPREHENSIVE) {
                    await resetVehicleImages();
                  }
                  await cancelPolicyData(
                    data,
                    isCrossClicked,
                    productCode,
                    route
                  );
                  setIsDisabled(true);
                }}
                backPressAction={() => {
                  setIsDisabled(true);
                  cancelPolicyData(data, isCrossClicked, productCode, route);
                  setIsDisabled(true);
                }}
              />
            </ScrollView>
            <View style={[style.bottom, {paddingBottom: bottom || 10}]}>
              <View style={{flex: 1}}>
                <TermsConfirmation
                  isChecked={isActive}
                  onPressLink={onPressLink}
                  onPressCheckbox={onPressCheckbox}
                />
              </View>
              <Button
                action={onPressNext}
                disabled={!isActive || isLoading}
                label={t('Confirm.Button')}
              />
            </View>
          </>
        ) : null}
        <Loader visible={isDisabled} />
        <InsufficientBalanceModal modalRef={insufficientRef} />
      </View>
    </SummeryPageWrapper>
  );
};
