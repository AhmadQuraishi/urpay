//@flow

import type {Node} from 'react';

import {useNavigation, useRoute} from '@react-navigation/core';
import {PageSpace} from '../../components';
import {Loader} from '../../components/Loader';
import {MultiStepFlowV2} from '../../components/MultiStepFlowV2';
import {EmkanTerms} from './components/EmkanTerms';
import {useApplication} from './hooks/useApplication';
import {useEmkanState} from './hooks/useEmkanState';
import {useGenerateOTP} from './hooks/useGenerateOTP';
import {ApplicationStepper} from './screens/application/ApplicationStepper';
import {ApplicationSuccess} from './screens/application/ApplicationSuccess';
import {EmployerInformation} from './screens/application/EmployerInformation';
import {IncomeInformation} from './screens/application/IncomeInformation';
import {MonthlyExpenses} from './screens/application/MonthlyExpenses';
import {OTPVerification} from './screens/application/OTPVerification';
import {PersonalInformation} from './screens/application/PersonalInformation';
import {RequiredFiles} from './screens/application/RequiredFiles';
import {ReviewApplication} from './screens/application/ReviewApplication';

import React, {useCallback, useMemo, useTransition} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet} from 'react-native';
import {heightPercentageToDP} from 'react-native-responsive-screen';
import {PrivateRoutes} from '../../routes/RoutesList';
import {useStyle} from 'src/Theme/useStyle';
import Screen from '../sadad/components/screen';

export const EmkanApplicationFlow = (): Node => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const styles = useStyle(style);

  const {params} = useRoute();
  const {declaration, applicationId} = params || {};
  const {
    activeStep,
    setActiveStep,
    isSGV,
    setOtpToken,
    requestId,
    termsChecked,
    setTermsChecked,
    simahChecked,
    setSimahChecked,
    isButtonDisabled,
    steps,
    ...rest
  } = useEmkanState({declaration, applicationId});

  const {generateOTP} = useGenerateOTP();
  const {applicationLoading, confirmEmkanApplication} = useApplication();

  const [isPending, startTransition] = useTransition();

  const headerBackButtonAction = useCallback(async () => {
    startTransition(async () => {
      if (activeStep && !applicationId) {
        if (activeStep === steps.REQUIRED_FILES) {
          navigation.navigate(PrivateRoutes.EMKAN.EMKAN_DASHBOARD);
        }
        setActiveStep((value) => value - 1);
        return;
      }
      navigation.goBack();
    });
  }, [activeStep, applicationId, steps.REQUIRED_FILES]);

  const HEADER_CONFIG = useMemo(
    () => ({
      headerText: t(
        activeStep === steps.OTP_VERIFICATION
          ? 'VerificationCode.Header'
          : activeStep === steps.REQUIRED_FILES
            ? 'Emkan.ReqFiles.Title'
            : 'Emkan.PersInfo.Header'
      ),
      withDefaultLeftIcon: false,
      leftIcon:
        activeStep === steps.OTP_VERIFICATION
          ? undefined
          : {icon: 'ArrowLeft', action: headerBackButtonAction},
      withDefaultRightIcon: activeStep === steps.OTP_VERIFICATION,
    }),
    [headerBackButtonAction, t, activeStep]
  );

  const states = useMemo(
    () => ({
      activeStep,
      setActiveStep,
      isSGV,
      setOtpToken,
      requestId,
      termsChecked,
      setTermsChecked,
      simahChecked,
      setSimahChecked,
      isButtonDisabled,
      steps,
      ...rest,
    }),
    [
      activeStep,
      setActiveStep,
      isSGV,
      setOtpToken,
      requestId,
      termsChecked,
      setTermsChecked,
      simahChecked,
      setSimahChecked,
      isButtonDisabled,
      steps,
      rest,
    ]
  );

  const handleButtonClick = useCallback(async () => {
    if (activeStep === steps.REVIEW_APPLICATION) {
      if (!declaration?.nid) {
        return;
      }
      const otpResult = await generateOTP(declaration.nid);
      if (otpResult && typeof otpResult === 'string') {
        setOtpToken(otpResult);
        setActiveStep((step) => step + 1);
      }
    } else if (activeStep === steps.REQUIRED_FILES) {
      const result = await confirmEmkanApplication({
        simahConsentFlag: true,
        applicationId: applicationId || requestId,
      });
      if (result) {
        setActiveStep((step) => step + 1);
      }
    } else {
      const result = await rest.saveDeclaration();
      if (result) {
        setActiveStep((step) => step + 1);
      }
    }
  }, [
    simahChecked,
    steps.REVIEW_APPLICATION,
    steps.REQUIRED_FILES,
    declaration?.nid,
    rest.saveDeclaration,
    setActiveStep,
    setOtpToken,
    applicationId,
    requestId,
    activeStep,
  ]);

  const bottomStickyBtn = useMemo(
    () => ({
      label:
        activeStep === steps.REVIEW_APPLICATION
          ? 'ApplyNow.Button'
          : activeStep === steps.REQUIRED_FILES
            ? 'Submit.Button'
            : 'General.Next',
      disabled: isButtonDisabled,
      onPress: handleButtonClick,
    }),
    [
      t,
      setActiveStep,
      activeStep,
      handleButtonClick,
      isButtonDisabled,
      steps.REQUIRED_FILES,
      steps.REVIEW_APPLICATION,
    ]
  );

  const toggleSimahCheck = useCallback(
    () => setSimahChecked((value) => !value),
    [setSimahChecked]
  );

  const components = useMemo(
    () =>
      !!applicationId
        ? [<RequiredFiles />, <ApplicationSuccess />]
        : [
            <PersonalInformation />,
            isSGV ? null : <EmployerInformation />,
            <IncomeInformation />,
            <MonthlyExpenses />,
            <ReviewApplication />,
            <OTPVerification />,
            <RequiredFiles />,
            <ApplicationSuccess />,
          ].filter(Boolean),
    [isSGV, !!applicationId]
  );

  const isSuccessStep = useMemo(
    () => activeStep === steps.APPLICATION_SUCCESS,
    [activeStep, steps.APPLICATION_SUCCESS]
  );

  const removeExtraSpace = useMemo(
    () =>
      activeStep === steps.OTP_VERIFICATION ||
      activeStep === steps.REVIEW_APPLICATION,
    [activeStep, steps.OTP_VERIFICATION, steps.REVIEW_APPLICATION]
  );

  return (
    <Screen
      withHeader={!isSuccessStep}
      withBottomPadding={!isSuccessStep}
      withBottomStickyButton={
        ![steps.OTP_VERIFICATION, steps.APPLICATION_SUCCESS].includes(
          activeStep
        )
      }
      withPadding={!isSuccessStep}
      bottomStickyBtn={bottomStickyBtn}
      header={HEADER_CONFIG}>
      {isSuccessStep || removeExtraSpace ? null : <PageSpace size={20} />}
      <ApplicationStepper
        stepNumber={activeStep}
        isSGV={isSGV}
        applicationId={applicationId}
      />
      {isSuccessStep || removeExtraSpace ? null : <PageSpace size={20} />}
      <MultiStepFlowV2
        activeStep={activeStep}
        states={states}
        scrollEnabled={false}>
        {components.map((item) => item)}
      </MultiStepFlowV2>
      {activeStep === steps.REVIEW_APPLICATION ? (
        <>
          <EmkanTerms
            isClickable
            checked={termsChecked}
            onCheck={setTermsChecked}
          />
          <PageSpace />
          <EmkanTerms
            checked={simahChecked}
            isClickable={false}
            onCheck={toggleSimahCheck}
            label={t('Emkan.ReqFiles.Checkbox')}
          />
          <PageSpace size={70} />
        </>
      ) : null}
      <Loader visible={applicationLoading || rest.declarationLoading} />
    </Screen>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    checkbox: {
      height: 40,
      justifyContent: 'flex-end',
      marginBottom: heightPercentageToDP(6),
    },
  });
