import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import CardsDashboard from 'src/v2/features/cards/screens/dashboard';
import CardsSettings from 'src/v2/features/cards/screens/settings';
import CardsSettingsSetNewPin from 'src/v2/features/cards/screens/settings/changePinCode/setNewPin';
import CardsSettingsConfirmNewPin from 'src/v2/features/cards/screens/settings/changePinCode/confirmNewPin';
import CardsSettingsChangePinVerificationCode from 'src/v2/features/cards/screens/settings/changePinCode/changePinVerificationCode';
import CardsSettingsTerminateCard from 'src/v2/features/cards/screens/settings/terminateCard';
import CardsSettingsTerminateCardConfirmation from 'src/v2/features/cards/screens/settings/terminateCard/confirmation';
import CardsSettingsTerminateCardVerfificationCode from 'src/v2/features/cards/screens/settings/terminateCard/verification';
import CardsSettingsReplacementCard from 'src/v2/features/cards/screens/settings/replacement/reasons';
import CardsSettingsReplacementCardConfirmation from 'src/v2/features/cards/screens/settings/replacement/confirmation';
import CardsSettingsReplacementVerficationCode from 'src/v2/features/cards/screens/settings/replacement/replacementVerificationCode';
import CardsSettingsSuccessScreen from 'src/v2/features/cards/screens/settings/components/successScreen';
import CardsSettingsActivateCardOTP from 'src/v2/features/cards/screens/settings/components/ActivateCard/OTP';
import CardsSettingsActivateCardIVR from 'src/v2/features/cards/screens/settings/components/ActivateCard/IVR';

import CardIssuanceOptions from 'src/v2/features/cards/screens/issuance/options';
import {PrivateRoutes as PRV_Routes} from '../../../routes/RoutesList';
import {CardsContextProvider} from 'src/v2/features/cards/context';
import CardBenefitsDetails from 'src/v2/features/cards/screens/issuance/cardBenefits';
import {CardIssuanceConfirmation} from 'src/v2/features/cards/screens/issuance/confirmation';
import CardsNationalAddress from 'src/v2/features/cards/screens/issuance/address';
import CardIssuanceOTP from 'src/v2/features/cards/screens/issuance/otp';
import CardIssuancePin from 'src/v2/features/cards/screens/issuance/setPin';
import CardIssuanceConfirmPin from 'src/v2/features/cards/screens/issuance/confirmPin';
import CardIssuanceIVR from 'src/v2/features/cards/screens/issuance/ivr';
import CardIssuanceSuccess from 'src/v2/features/cards/screens/issuance/success';
import PasscodeVerification from 'src/v2/features/cards/screens/dashboard/components/ShowCardDetails/passcode';
import BraceletIssuanceOptions from 'src/v2/features/cards/screens/bracelet/options';
import BraceletIssuanceOTP from 'src/v2/features/cards/screens/bracelet/otp';
import BraceletIssuanceNFC from 'src/v2/features/cards/screens/bracelet/nfc';
import BraceletIssuancePin from 'src/v2/features/cards/screens/bracelet/setPin';
import BraceletIssuanceConfirmPin from 'src/v2/features/cards/screens/bracelet/confirmPin';
import BraceletIssuanceSuccess from 'src/v2/features/cards/screens/bracelet/success';
import CardIssuanceInRegistration from 'src/v2/features/cards/screens/registration/confirmation';
import CardIssuanceInRegistrationSuccess from 'src/v2/features/cards/screens/registration/success';

const Stack = createNativeStackNavigator();

export const CardsRoutes = () => {
  return (
    <CardsContextProvider>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        headerMode={'none'}
        initialRouteName={PRV_Routes.CARDS.CARDS_DASHBOARD}>
        <Stack.Screen
          name={PRV_Routes.CARDS.CARDS_DASHBOARD}
          component={CardsDashboard}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.CARD_INFO.PASSCODE_VERFICATION}
          component={PasscodeVerification}
          options={{gestureEnabled: false}}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.ISSUANCE.OPTIONS}
          component={CardIssuanceOptions}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.ISSUANCE.SET_PIN}
          component={CardIssuancePin}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.ISSUANCE.SUCCESS}
          component={CardIssuanceSuccess}
          options={{gestureEnabled: false}}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.ISSUANCE.IVR}
          component={CardIssuanceIVR}
          options={{gestureEnabled: false}}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.ISSUANCE.CONFIRMATION}
          component={CardIssuanceConfirmation}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.ISSUANCE.ADDRESS}
          component={CardsNationalAddress}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.ISSUANCE.OTP}
          component={CardIssuanceOTP}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.ISSUANCE.CONFIRM_PIN}
          component={CardIssuanceConfirmPin}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.CARDS_SETTINGS}
          component={CardsSettings}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.ISSUANCE.CONVERT_TO_PHYSICAL}
          component={CardBenefitsDetails}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.SETTINGS.CHANGE_PIN.NEW_PIN}
          component={CardsSettingsSetNewPin}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.SETTINGS.CHANGE_PIN.CONFIRM_PIN}
          component={CardsSettingsConfirmNewPin}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.SETTINGS.CHANGE_PIN.CHANGE_PIN}
          component={CardsSettingsChangePinVerificationCode}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.SETTINGS.TERMINATE.TERMINATE_CARD}
          component={CardsSettingsTerminateCard}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.SETTINGS.TERMINATE.TERMINATE_CARD_CONFIRMATION}
          component={CardsSettingsTerminateCardConfirmation}
        />
        <Stack.Screen
          name={
            PRV_Routes.CARDS.SETTINGS.TERMINATE.TERMINATE_CARD_VerfificationCode
          }
          component={CardsSettingsTerminateCardVerfificationCode}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.SETTINGS.REPLACEMENT.REPLACEMENT_CARD}
          component={CardsSettingsReplacementCard}
        />

        <Stack.Screen
          name={
            PRV_Routes.CARDS.SETTINGS.REPLACEMENT.REPLACEMENT_CARD_CONFIRMATION
          }
          component={CardsSettingsReplacementCardConfirmation}
        />
        <Stack.Screen
          name={
            PRV_Routes.CARDS.SETTINGS.REPLACEMENT
              .REPLACEMENT_CARD_VerfificationCode
          }
          component={CardsSettingsReplacementVerficationCode}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.SETTINGS.SUCCESS}
          component={CardsSettingsSuccessScreen}
          options={{gestureEnabled: false}}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.SETTINGS.ACTIVATE.OTP}
          component={CardsSettingsActivateCardOTP}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.SETTINGS.ACTIVATE.IVR}
          component={CardsSettingsActivateCardIVR}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.BRACELET.OPTIONS}
          component={BraceletIssuanceOptions}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.BRACELET.OTP}
          component={BraceletIssuanceOTP}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.BRACELET.NFC}
          component={BraceletIssuanceNFC}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.BRACELET.SET_PIN}
          component={BraceletIssuancePin}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.BRACELET.CONFIRM_PIN}
          component={BraceletIssuanceConfirmPin}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.BRACELET.SUCCESS}
          component={BraceletIssuanceSuccess}
        />
      </Stack.Navigator>
    </CardsContextProvider>
  );
};

export const RegistrationCardIssuanceRoutes = () => {
  return (
    <CardsContextProvider>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        headerMode={'none'}
        initialRouteName={PRV_Routes.CARDS.REGISTRATION.CONFIRMATION}>
        <Stack.Screen
          name={PRV_Routes.CARDS.ISSUANCE.SET_PIN}
          component={CardIssuancePin}
          initialParams={{isInRegistration: true}}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.ISSUANCE.IVR}
          component={CardIssuanceIVR}
          options={{gestureEnabled: false}}
          initialParams={{isInRegistration: true}}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.ISSUANCE.OTP}
          component={CardIssuanceOTP}
          initialParams={{isInRegistration: true}}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.ISSUANCE.CONFIRM_PIN}
          component={CardIssuanceConfirmPin}
          initialParams={{isInRegistration: true}}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.REGISTRATION.CONFIRMATION}
          component={CardIssuanceInRegistration}
          initialParams={{isInRegistration: true}}
        />
        <Stack.Screen
          name={PRV_Routes.CARDS.REGISTRATION.SUCCESS}
          component={CardIssuanceInRegistrationSuccess}
          options={{gestureEnabled: false}}
          initialParams={{isInRegistration: true}}
        />
      </Stack.Navigator>
    </CardsContextProvider>
  );
};
