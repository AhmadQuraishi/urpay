import React, {useMemo, useEffect} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ScreenWithMultiSteps from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {InternationalTransferContext} from '../context';
import {
  IInternationalTransferProps,
  InternationalTransferScreenNames,
  IInternationalTransferStates,
  TransferJourneyMode,
} from '../types';
import {useController} from './useController';
import EnterAmount from './enterAmount';
import TransferFee from './transferFee';
import PurposeOfTransfer from './purposeOfTransfer';
import Confirmation from './confirmation';
import OTP from './otp';
import Success from './success';
import InternationalBeneficiaryForm from 'src/v2/features/transfers/features/beneficiaries/components/InternationalBeneficiaryForm';
import TermsAndConditions from './termsAndConditions';
import SelectBeneficiary from './selectBeneficiary';
import SelectCountry from './country';
import DeliveryOption from './deliveryOption';
import Currency from './currency';
import Loader from 'src/v2/components/atoms/loader';
import Screen from 'src/v2/components/templates/screens/screen';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import {
  BUTTON_APPEARANCE,
  BUTTON_TYPES,
} from 'src/v2/components/atoms/button/constants';
import {analytics} from 'src/analytics';
import InsufficientBalanceModal from 'src/v2/components/templates/sheets/InsufficientBalanceModal';
import {
  ApplyFeesInfoModal,
  SanctionCheckModal,
  TFPRIModal,
  WUDeclarationPopUp,
} from '../components';
import {StyleSheet, View} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';
import { useNavigation } from '@react-navigation/core';
import highRiskCountry from './highRiskCountry';

const Stack = createNativeStackNavigator();

export const InternationalTransfer: React.FC<IInternationalTransferProps> = (
  props
) => {
  const states = useController(props);
  const navigation = useNavigation<any>();
  const style = useStyle(styles);
  const context = React.useContext(InternationalTransferContext) as {
    currentScreen?: InternationalTransferScreenNames;
  } | null;

  // Analytics logging - match old implementation pattern
  // Old pattern: logScreenView callback from MultiStepFlow that logs with transferOption
  // New pattern: useEffect watching context changes
  useEffect(() => {
    try {
      const mtoId = states?.selectedMtoId || '';
      const currentScreen = context?.currentScreen;
      const screenName = currentScreen ? String(currentScreen) : '';

      // Match old pattern: `${screenName}.${transferOption}` when transferOption exists
      if (mtoId && screenName) {
        analytics.logScreenView(`${screenName}.${mtoId}`);
      } else if (screenName) {
        analytics.logScreenView(screenName);
      }
    } catch (e) {
      // no-op
    }
  }, [context?.currentScreen, states?.selectedMtoId]);

  const headerPropsForLoadingScreen: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'POP',
      headerLabel: {key: 'IntTransfer.Header'},
    }),
    []
  );

  if (states?.isBlockedOrUnderReview) {
    return (
      <Screen headerProps={headerPropsForLoadingScreen}>
        <Text
          label={{
            key: 'beneficiaries.messages.23',
            interpolationMap: {nickName: states.beneficiaryDetails?.firstName},
          }}
        />
        <Button
          type={BUTTON_TYPES.PRIMARY_DEFAULT}
          appearance={BUTTON_APPEARANCE.LARGE}
          label={{key: 'beneficiaries.messages.24'}}
          onPress={states.retryCheck}
          style={style.retryButton}
        />
      </Screen>
    );
  }

  const initialScreen =
    states?.journeyMode === TransferJourneyMode.GLOBAL_WALLET && !states?.beneficiaryId
      ? InternationalTransferScreenNames.SELECT_BENEFICIARY
      : states?.journeyMode === TransferJourneyMode.ESTIMATOR
      ? InternationalTransferScreenNames.SELECT_COUNTRY
      : InternationalTransferScreenNames.ENTER_AMOUNT;

  return (
    <>
      <ScreenWithMultiSteps<
        InternationalTransferScreenNames,
        IInternationalTransferStates
      >
        context={InternationalTransferContext}
        screenNames={InternationalTransferScreenNames}
        initialScreen={
          initialScreen
        }
        overlay={
          <>
            <WUDeclarationPopUp ref={states.wuDeclarationRef} />
            <InsufficientBalanceModal
              ref={states.insufficientRef}
              onPressAddMoney={states.onAddMoney}
            />
            <ApplyFeesInfoModal
              ref={states.applyFeesInfoModalRef}
              mto={states.selectedMtoId}
            />
            <TFPRIModal
              ref={states.tfpriModalRef}
              deliveryOption={states.deliveryOption}
            />
            <SanctionCheckModal ref={states.sanctionCheckModalRef} onClose={navigation.goBack} />
          </>
        }
        states={states}>
        <Stack.Screen
          name={InternationalTransferScreenNames.ENTER_AMOUNT}
          component={EnterAmount}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={InternationalTransferScreenNames.TRANSFER_FEE}
          component={TransferFee}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={InternationalTransferScreenNames.PURPOSE_OF_TRANSFER}
          component={PurposeOfTransfer}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={InternationalTransferScreenNames.HIGH_RISK_COUNTRY}
          component={highRiskCountry}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={InternationalTransferScreenNames.MISSING_BENEFICIARY_DETAILS}
          component={InternationalBeneficiaryForm}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={InternationalTransferScreenNames.CONFIRMATION}
          component={Confirmation}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={InternationalTransferScreenNames.OTP}
          component={OTP}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={InternationalTransferScreenNames.SUCCESS}
          component={Success}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={InternationalTransferScreenNames.TERMS_AND_CONDITIONS}
          component={TermsAndConditions}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name={InternationalTransferScreenNames.SELECT_COUNTRY}
          component={SelectCountry}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={InternationalTransferScreenNames.DELIVERY_OPTION}
          component={DeliveryOption}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={InternationalTransferScreenNames.CURRENCY}
          component={Currency}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={InternationalTransferScreenNames.SELECT_BENEFICIARY}
          component={SelectBeneficiary}
          options={{headerShown: false}}
        />
      </ScreenWithMultiSteps>

      {states?.loading && (
        <View style={style.loadingContainer}>
          <Loader size="large" />
        </View>
      )}
    </>
  );
};

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 10000,
      backgroundColor: appStylesV2.background_dark_30,
    },
    retryButton: {
      marginTop: 20,
    },
  });
