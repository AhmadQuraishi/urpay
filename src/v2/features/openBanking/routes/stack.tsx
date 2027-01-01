import * as React from 'react';
import noop from 'lodash/noop';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/core';
import {useDispatch} from 'react-redux';

import OnboardingScreen from '../screens/onboarding';
import ConnectedServicesScreen from '../screens/connectedServices';
import ConsentsFilterScreen from '../screens/consentsFilter';
import ConnectedServiceDetailsScreen from '../screens/connectedServiceDetails';
import DisconnectSuccessScreen from '../screens/disconnectSuccess';
import ConsentTermsScreen from '../screens/consentTerms';
import TransferringScreen from '../screens/transferring';

import {
  BridgeHandle,
  ConsentCallbackContext,
  ConsentFlowProvider,
  EntryParams,
  HiddenAuthBridge,
} from '../contexts/ConsentFlowContext';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import {useDashboardOnboardingGate} from '../hooks/useDashboardOnboardingGate';
import {
  LOGIN_STATUS,
  SetLoginStatus,
} from 'src/redux/redux.actions/setLoginStatus';
import {OpenBankingRouteNames} from './list';

const Stack = createNativeStackNavigator();

export const OpenBankingRoutes: React.FC = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {hasSeenOnboarding} = useDashboardOnboardingGate();

  const bridgeRef = React.useRef<BridgeHandle | null>(null);
  const [entryParams, setEntryParams] = React.useState<EntryParams | null>(
    null
  );
  const [consentCallback, setConsentCallback] =
    React.useState<ConsentCallbackContext | null>(null);
  const [returnUrl, setReturnUrl] = React.useState<string | null>(null);
  const [showAuthErrorModal, setShowAuthErrorModal] = React.useState(false);

  const onBridgeFinished = React.useCallback(() => {
    dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
    navigation.goBack();
  }, [dispatch, navigation]);

  const onBridgeError = React.useCallback(() => {
    setShowAuthErrorModal(true);
  }, []);

  const onAuthErrorDone = React.useCallback(() => {
    setShowAuthErrorModal(false);
    navigation.getParent()?.goBack() ?? navigation.goBack();
  }, [navigation]);

  return (
    <ConsentFlowProvider
      bridgeRef={bridgeRef}
      entryParams={entryParams}
      setEntryParams={setEntryParams}
      consentCallback={consentCallback}
      setConsentCallback={setConsentCallback}
      setReturnUrl={setReturnUrl}>
      {entryParams || returnUrl ? (
        <HiddenAuthBridge
          ref={bridgeRef}
          clientId={entryParams?.clientId ?? ''}
          requestUri={entryParams?.requestUri ?? ''}
          returnUrl={returnUrl ?? undefined}
          onConsentContext={setConsentCallback}
          onFinished={onBridgeFinished}
          onError={onBridgeError}
        />
      ) : null}
      <Stack.Navigator
        initialRouteName={
          hasSeenOnboarding
            ? OpenBankingRouteNames.CONNECTED_SERVICES
            : OpenBankingRouteNames.ONBOARDING
        }
        screenOptions={{headerShown: false}}>
        <Stack.Screen
          name={OpenBankingRouteNames.ONBOARDING}
          component={OnboardingScreen}
        />
        <Stack.Screen
          name={OpenBankingRouteNames.CONNECTED_SERVICES}
          component={ConnectedServicesScreen}
        />
        <Stack.Screen
          name={OpenBankingRouteNames.CONSENTS_FILTER}
          component={ConsentsFilterScreen}
        />
        <Stack.Screen
          name={OpenBankingRouteNames.CONNECTED_SERVICE_DETAILS}
          component={ConnectedServiceDetailsScreen}
        />
        <Stack.Screen
          name={OpenBankingRouteNames.DISCONNECT_SUCCESS}
          component={DisconnectSuccessScreen}
        />
        <Stack.Screen
          name={OpenBankingRouteNames.CONSENT_TERMS}
          component={ConsentTermsScreen}
        />
        <Stack.Screen
          name={OpenBankingRouteNames.TRANSFERRING}
          component={TransferringScreen}
        />
      </Stack.Navigator>
      <InfoModal
        isOpen={showAuthErrorModal}
        // The button only closes the sheet; onClose then runs the Done handler,
        // so it fires exactly once whether the user taps or swipes down.
        onClose={onAuthErrorDone}
        sheetSize="S"
        modalType="warning"
        icon={{name: 'RevampTriangleExclamationMark'}}
        titleLabel={{key: 'OpenBanking.Error.Title'}}
        messageLabel={{key: 'neopWallet&Vas.Authentication.Description'}}
        primaryButton={{
          label: {key: 'GotIt.Button'},
          type: 'primary_default',
          action: noop,
        }}
      />
    </ConsentFlowProvider>
  );
};
