import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { Tour } from 'src/v2/features/tour';
import {
  Registration,
  RegistrationDateOfBirth,
  RegistrationSetupPasscode,
  RegistrationConfirmPasscode,
  RegistrationSuccess,
} from 'src/v2/features/registration';
import {
  ChangeMobileSuccess,
  NafathChangeMobileGuide,
} from 'src/v2/features/changeMobileNumber';
import ChangeMobilePasscode from 'src/features/authentication/login/components/ChangeMobilePasscode';
import QuickLoginCamera from 'src/features/authentication/login/quickLoginCamera';
import { Registration_AbsherVerification_OTP } from 'src/features/authentication/auth.registration.absherVerification.otp';
import { Auth_EnableBiometrics } from 'src/features/authentication/auth.enableBiometrics';
import { Auth_EnableNotifications } from 'src/features/authentication/auth.enableNotifications';
import { Login_ChangeMobile_AbsherVerification } from 'src/features/authentication/auth.login.absherVerification';
import { Login_ChangeMobile_AbsherVerification_OTP } from 'src/features/authentication/auth.login.absherVerification.otp';
import { GeolocationPage } from 'src/container/enableGeolocation/geolocationPage';
import { SelaTopupCardResult } from 'src/container/Sela/selaTopupCardResult';
import { SelaTopupCardEnterAmount } from 'src/container/Sela/selaTopupCardEnterAmount';
import { PrivateRoutes, PrivateRoutes as PRV_Routes } from './RoutesList';
import { LandingScreen as LandingAuth } from 'src/v2/features/landing';
import {
  Login,
  LoginOTP,
  LoginPasscode,
  QuickLoginPasscode,
} from 'src/v2/features/login';
import { PublicRoutes as PBL_Routes } from './RoutesList';
import {
  VerifyScreen,
  ApprovalPendingScreen,
} from 'src/v2/features/kidVerification';
import ChangeMobile from 'src/v2/features/profile/features/changePhoneNumber/enterPhoneNumber';
import ChangeMobileOTP from 'src/v2/features/profile/features/changePhoneNumber/otp';
import ProfileChangeMobileSuccess from 'src/v2/features/profile/features/changePhoneNumber/success';
import FamilyRequestDetail from 'src/v2/features/familyRequests/screens/requestDetails';
import FamilyWalletLinking from 'src/v2/features/familyRequests/screens/walletLinking';
import AbsherAlert from 'src/features/authentication/login/components/AbsherAlert';
import { NafathVerification as ChangeMobileNafath } from 'src/v2/features/profile.verification';
import RegistrationProspectMobilePending from 'src/features/authentication/registration/registrationProspectMobilePending';
import { useSelector } from 'react-redux';
import { getLoginPendingTermsAndConditionVersion } from 'urpay/redux/redux.selectors';
import { TermsAndConditions } from 'src/container/termsAndConditions';
import { VPNTracker } from 'src/features/security/VPNTracker';
import ForceFeatureUpdate from 'src/components/ForceFeatureUpdate';
import { Language } from 'src/v2/features/language';
// import {MultiStepVerifications} from 'src/features/verification/MultiStepVerifications';
import { MultiStepVerifications } from 'src/v2/features/verification';

import RegistrationThroughParent from 'src/v2/features/registrationThroughParent';
import ConsentPolicyUpdate from 'src/container/consents/ConsentPolicyUpdate';
import ConsentPolicyView from 'src/container/consents/ConsentPolicyView';
import { isConsentFeatureEnabled } from 'urpay/utils/FUNC/consentUtils';
import kycForm from 'src/v2/features/kycForm';
import PEPFlowScreen from 'src/v2/features/kycForm/screens/pepFlow';
import { ForgetPassword } from 'src/v2/features/forgetPassword';
import ScreenWithOTP from '../components/templates/screens/screenWithOTP';
import screenWithMicroSite from '../components/templates/screens/screenWithMicroSite';
import {
  AbsherConsentScreen,
  AbsherVerificationScreen,
} from 'src/v2/features/absher';

import { RegistrationCardIssuanceRoutes } from 'src/v2/features/cards/routes/stack';
import { KycResult } from '../features/kycForm/screens/success';
import KidKYC from 'src/v2/features/KidKYC';
import childVerification from '../features/familyWallet/screens/childVerification';

const StackNavigation = createStackNavigator();

const PublicRoutes = [
  {
    name: 'Tour',
    component: Tour,
    visible: false,
  },
  {
    name: PBL_Routes.AUTHENTICATION.LANDING_AUTHENTICATION,
    component: LandingAuth,
  },
  {
    name: PBL_Routes.AUTHENTICATION.LOGIN,
    component: Login,
  },
  {
    name: 'geolocationPage',
    component: GeolocationPage,
  },
  {
    name: 'vpnTrackerPage',
    component: VPNTracker,
  },
  {
    name: PBL_Routes.AUTHENTICATION.LOGIN_OTP,
    component: LoginOTP,
    visible: false,
  },
  {
    name: PBL_Routes.AUTHENTICATION.LOGIN_PASSCODE,
    component: LoginPasscode,
    visible: false,
  },
  {
    name: PBL_Routes.AUTHENTICATION.CHANGE_MOBILE_PASSCODE,
    component: ChangeMobilePasscode,
    visible: false,
  },
  {
    name: PBL_Routes.AUTHENTICATION.REGISTRATION,
    component: Registration,
    visible: false,
  },
  {
    name: PBL_Routes.AUTHENTICATION.REGISTRATION_OTP,
    component: ScreenWithOTP,
    visible: false,
  },
  {
    name: PBL_Routes.AUTHENTICATION.REGISTRATION_PASSCODE,
    component: RegistrationSetupPasscode,
    visible: false,
  },
  {
    name: PBL_Routes.AUTHENTICATION.REGISTRATION_DATE_OF_BIRTH,
    component: RegistrationDateOfBirth,
    visible: false,
    options: { gestureEnabled: false },
  },
  {
    name: PBL_Routes.AUTHENTICATION.REGISTRATION_PASSCODE_CONFIRM,
    component: RegistrationConfirmPasscode,
    visible: false,
  },
  {
    name: PBL_Routes.AUTHENTICATION.REGISTRATION_SUCCESS,
    component: RegistrationSuccess,
    visible: false,
  },

  {
    name: 'Registration_AbsherVerification_OTP',
    component: Registration_AbsherVerification_OTP,
    visible: false,
  },
  {
    name: 'Auth_EnableBio',
    component: Auth_EnableBiometrics,
  },
  {
    name: 'Auth_EnableNotification',
    component: Auth_EnableNotifications,
  },
  {
    name: PBL_Routes.AUTHENTICATION.QUICK_LOGIN_CAMERA,
    component: QuickLoginCamera,
  },
  {
    name: PBL_Routes.AUTHENTICATION.QUICK_LOGIN_PASSCODE,
    component: QuickLoginPasscode,
  },

  {
    name: 'Login_ChangeMobile_AbsherVerification',
    component: Login_ChangeMobile_AbsherVerification,
    iconName: '',
    label: '',
    visible: false,
  },
  {
    name: 'Login_ChangeMobile_AbsherVerification_OTP',
    component: Login_ChangeMobile_AbsherVerification_OTP,
    iconName: '',
    label: '',
    visible: false,
  },
  {
    name: PRV_Routes.DASHBOARD.TOPUP_SELA_CARD,
    component: SelaTopupCardEnterAmount,
    iconName: '',
    label: '',
    visible: false,
  },
  {
    name: PRV_Routes.DASHBOARD.SELA_TOPUP_RESULT,
    component: SelaTopupCardResult,
    iconName: '',
    label: '',
    visible: false,
  },
  {
    name: PBL_Routes.AUTHENTICATION.VerifyScreen,
    component: VerifyScreen,
    visible: false,
    options: { gestureEnabled: false },
  },
  {
    name: PBL_Routes.AUTHENTICATION.APPROVAL_PENDING,
    component: ApprovalPendingScreen,
    visible: false,
    options: { gestureEnabled: false },
  },
  {
    name: PBL_Routes.AUTHENTICATION.CHANGE_MOBILE_FAMILY,
    component: ChangeMobile,
    visible: false,
    options: { gestureEnabled: false },
  },
  {
    name: PBL_Routes.AUTHENTICATION.CHANGE_MOBILE_FAMILY_OTP,
    component: ChangeMobileOTP,
    visible: false,
    options: { gestureEnabled: false },
  },
  {
    name: PRV_Routes.CHANGE_MOBILE.Success,
    component: ProfileChangeMobileSuccess,
    visible: false,
  },
  {
    name: PRV_Routes.FAMILY_REQUESTS_V2.DETAILS,
    component: FamilyRequestDetail,
    visible: false,
  },
  {
    name: PRV_Routes.FAMILY_REQUESTS_V2.WALLET_LINKING,
    component: FamilyWalletLinking,
    visible: false,
  },
  {
    name: PBL_Routes.AUTHENTICATION.MultiStepVerifications,
    component: MultiStepVerifications,
    visible: false,
    options: { gestureEnabled: false },
  },
  {
    name: PRV_Routes.ABSHER.CONSENT,
    component: AbsherConsentScreen,
    visible: false,
    initialParams: { isInRegistration: true },
    options: { gestureEnabled: false },
  },
  {
    name: PRV_Routes.ABSHER.VERIFICATION,
    component: AbsherVerificationScreen,
    visible: false,
    initialParams: { isInRegistration: true },
  },
  {
    name: PBL_Routes.AUTHENTICATION.CHANGE_MOBILE_NAFATH,
    component: ChangeMobileNafath,
    visible: false,
  },
  {
    name: PBL_Routes.AUTHENTICATION.CHANGE_MOBILE_NAFATH_GUIDE,
    component: NafathChangeMobileGuide,
    visible: false,
    options: { gestureEnabled: false },
  },
  {
    name: PBL_Routes.AUTHENTICATION.ChangeMobileSuccess,
    component: ChangeMobileSuccess,
    visible: false,
  },
  {
    name: PBL_Routes.AUTHENTICATION.LOGIN_CHANGE_MOBILE_VERIFICATION,
    component: AbsherAlert,
    iconName: '',
    label: '',
    visible: false,
  },
  {
    name: PBL_Routes.AUTHENTICATION.REGISTRATION_PROSPECT_MOBILE_PENDING,
    component: RegistrationProspectMobilePending,
    visible: false,
  },
  {
    name: PBL_Routes.AUTHENTICATION.FORCE_FEATURE_UPDATE,
    component: ForceFeatureUpdate,
    visible: false,
    options: { gestureEnabled: false },
  },
  {
    name: PRV_Routes.DASHBOARD.PEP_FLOW,
    component: PEPFlowScreen,
    visible: false,
    options: { gestureEnabled: false },
  },
  {
    name: PBL_Routes.AUTHENTICATION.KYC,
    // component: MultiStepKyc,
    component: kycForm,
    visible: false,
    options: { gestureEnabled: false },
  },
  {
    name: PBL_Routes.AUTHENTICATION.KID_PROFILE_KYC,
    component: KidKYC,
    visible: false,
    options: { gestureEnabled: false },
  },
  {
    name: 'Language',
    component: Language,
  },
  {
    name: PBL_Routes.AUTHENTICATION.RESULT_KYC,
    component: KycResult,
    visible: false,
    options: { gestureEnabled: false },
  },
  {
    name: PBL_Routes.AUTHENTICATION.REGISTRATION_THROUGH_PARENT,
    component: RegistrationThroughParent,
    visible: false,
    options: { gestureEnabled: false },
  },
  {
    name: PBL_Routes.AUTHENTICATION.CONSENT_POLICY_VIEW,
    component: ConsentPolicyView,
    visible: false,
    options: { gestureEnabled: false },
  },
  {
    name: PBL_Routes.AUTHENTICATION.ForgotPasscode,
    component: ForgetPassword,
    visible: false,
    options: { gestureEnabled: false },
  },
  {
    name: PBL_Routes.SCREENS.SHOW_WEB_CONTENT,
    component: screenWithMicroSite,
    visible: false,
  },
  {
    name: PBL_Routes.AUTHENTICATION.ISSUE_CARD,
    component: RegistrationCardIssuanceRoutes,
    visible: false,
  },
];

type PublicNavigationType = {
  initialRouteName?: string,
};
const PublicNavigation = (props: PublicNavigationType) => {
  const state = useSelector(getLoginPendingTermsAndConditionVersion);
  const isConsentEnabled = isConsentFeatureEnabled();

  return (
    <>
      <StackNavigation.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName={props.initialRouteName}
      >
        {PublicRoutes.map((route, index) => {
          return (
            <StackNavigation.Screen
              key={route.name}
              name={route.name}
              component={route.component}
              initialParams={route.initialParams}
              // component={(routeProps) => (
              //   <route.component
              //     {...routeProps}
              //     navigation={routeProps.navigation}
              //   />
              // )}
              options={route.options}
            />
          );
        })}
        {isConsentEnabled ? (
          <StackNavigation.Screen
            name={PBL_Routes.AUTHENTICATION.TERMS_AND_CONDITIONS}
            component={ConsentPolicyUpdate}
            options={{ gestureEnabled: false }}
          />
        ) : state === null ? null : (
          <StackNavigation.Screen
            name={PBL_Routes.AUTHENTICATION.TERMS_AND_CONDITIONS}
            component={TermsAndConditions}
            options={{ gestureEnabled: false }}
          />
        )}
      </StackNavigation.Navigator>
    </>
  );
};

export default PublicNavigation;
