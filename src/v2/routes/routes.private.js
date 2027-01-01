// @flow
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeBottomTabNavigator } from '@react-navigation/bottom-tabs/unstable';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useRoute } from '@react-navigation/native';
import {
  CardStyleInterpolators,
} from '@react-navigation/stack';
import * as React from 'react';

import { Platform, View } from 'react-native';
import { useTheme } from 'src/Theme/useTheme';
import NationalAddressScreen from 'src/v2/features/profile/features/nationalAddress';
import { RegistrationSuccess } from 'src/v2/features/registration';
import { Addresses_Create_Google } from 'src/container/addressesCreateGoogle';
import { Chat } from 'src/container/chat';
import { Chat_Item } from 'src/container/chat/item';
import { Dashboard_Camera } from 'src/container/dashboard/camera';
import HelpCenter from 'src/container/helpCenter';
import { HelpCenter as HelpCenterNavigator } from 'src/v2/features/helpCenter/routes';
import FAQList from 'src/container/helpCenter.FAQ';
import Profile from 'src/v2/features/profile/screens/landing';
import UpdateNameScreen from 'src/v2/features/profile/features/changeName/updateName';
import UpdateNameLoadingScreen from 'src/v2/features/profile/features/changeName/updateNameLoading';
import UpdateNameSuccessScreen from 'src/v2/features/profile/features/changeName/updateNameSuccess';
import { Profile_Limits } from 'src/container/profile.limits';
import { Profile_ManageDevices } from 'src/container/profile.manageDevices';
import { Requests_RequestDetails } from 'src/container/requests.requestDetails';
import { Requests_RequestList } from 'src/container/requests.requestsList';
import { Beneficiaries_SendMoney_Confirm } from 'src/container/sendMoney.beneficiaries.confirm';
import { Beneficiaries_SendMoney } from 'src/container/sendMoney.beneficiaries.create';
import { CreateBeneficiary_OTP } from 'src/container/sendMoney.beneficiaries.otp';
import { CreateBeneficiary_Success } from 'src/container/sendMoney.beneficiaries.success';
import { SendMoney } from 'src/container/sendMoney/sendMoney';
import { SplitBill } from 'src/container/splitBill';
import { Registration_AbsherVerification_OTP } from 'src/features/authentication/auth.registration.absherVerification.otp';
import i18n from 'src/i18next/i18n';
import {
  ModalRoutes,
  PrivateRoutes as PRV_Routes,
  PublicRoutes,
} from './RoutesList';

import RequestMoneyV2 from 'src/container/RequestMoneyV2';

import { Card_WalletToWallet } from 'src/container/cards.walletToWallet';
import { Donations } from 'src/container/donations';
import DisplayMissionDetails from 'src/container/parentControlDashboard/FamilyMission/ModalSteps/DisplayMissionDetails';
import ChangeMobile from 'src/v2/features/profile/features/changePhoneNumber/enterPhoneNumber';
import { ProfileChangeMobileNafath } from 'src/container/profileChangeMobileNafath';
import ChangeMobileOTP from 'src/v2/features/profile/features/changePhoneNumber/otp';
import ProfileChangeMobileSuccess from 'src/v2/features/profile/features/changePhoneNumber/success';
import { Login_ChangeMobile_AbsherVerification_OTP } from 'src/features/authentication/auth.login.absherVerification.otp';
import { NGOOrderStatus } from 'src/features/foodpickup/screens/orderStatus/ngoOrderStatus';

import ConsentPolicyUpdate from 'src/container/consents/ConsentPolicyUpdate';
import ConsentPolicyView from 'src/v2/features/profile/screens/consentPolicyView';
import ConsentsV1 from 'src/container/consents/index';
import ConsentsV2 from 'src/v2/features/profile/screens/consents';
import { ManageRequest_Page } from 'src/container/requestsRequestListManagRequests';
import Settings from 'src/container/setting/setting';

import Appearance from 'src/features/appearance';
import Language from 'src/features/language/language';
//Marketplace
import Pages_ContactsList from 'src/components/Pages.ContactsList';
import { SendMoneyToInternationalBeneficiary } from 'src/container/sendMoney/sendMoneyToInternationalBeneficiary';
import { SendMoneyToLocalBeneficiaryProcess } from 'src/container/sendMoney/sendMoneyToLocalBeneficiaryProcess';
import { WalletToWallet } from 'src/container/transfer/walletToWallet';
import { NGOFoodPickUpPastOrders } from 'src/features/foodpickup/screens/pastOrders';
//expense and groups
import { AddExpenseAddContact } from 'src/container/expensesAddExpense/addExpenseAddContact';
import { AllGroups } from 'src/container/groups/allGroups';
import { GroupDetails } from 'src/container/groups/groupDetails';
//sela
import GenericModalAlert from 'src/components/GenericModalAlert';
import { AllCashback } from 'src/container/dashboard/allCashback';
import { Sela } from 'src/container/Sela/sela';
import { SelaAddNewSelaCard } from 'src/container/Sela/selaAddNewSelaCard';
import { SelaTopupCardEnterAmount } from 'src/container/Sela/selaTopupCardEnterAmount';
import { SelaTopupCardResult } from 'src/container/Sela/selaTopupCardResult';
import { Util } from 'urpay/utils';
//MoreMenue
import { Navigation_MoreNav } from 'src/components/Navigation.moreNavPage';
import { AddressUpdateForm } from 'src/container/addressesCreateGoogle/AddressupdateForm';
import CharityList from 'src/container/donations/donationCharityList';
import JoodEskan from 'src/container/donations/joodEskan';
import { MusandRoutes } from 'src/v2/features/musand/routes/routes.musand';
import { OffersRoutes } from 'src/v2/features/offers/routes/routes.offers';
import { ESim2Routes } from 'src/v2/features/eSim2/routes/routes.eSim2';

import ParentKidProfile from 'src/container/parentKidProfile';
import ParentKidPermissions from 'src/container/parentKidProfile/parentKidPermissions';
import { ReferralToFriends } from 'src/container/referralToFriends';
import { Survey } from 'src/container/survey';
import { SurveyCheck } from 'src/container/survey/surveyCheck';
//ngo
import CashbackDonation from 'src/container/donations/cashbackDonation';
import AbsherAlert from 'src/features/authentication/login/components/AbsherAlert';
import { useSelector } from 'react-redux';
import ForceFeatureUpdate from 'src/components/ForceFeatureUpdate';
import AllTransfersFilter from 'src/container/dashboard/allTransfersFilter';
import { CreateFamilyWallet } from 'src/container/family.wallet/CreateFamilyWallet';
import { MissionDetails as MissionsDetails } from 'src/v2/features/kid/mission';
import RewardDetails from 'src/v2/features/kid/mission/screens/rewardDetails';
import { OnboardingFamilyMission } from 'src/container/family.wallet/FamilyMission/parent/components/OnboardingFamilyMission';
import { FamilyWalletAddMoney } from 'src/container/family.wallet/FamilyWalletAddMoney';
import { FamilyWalletAutoTopup } from 'src/container/family.wallet/FamilyWalletAutoTopup';
import { FamilyWalletDetails } from 'src/container/family.wallet/FamilyWalletDetails';
import { FamilyWalletSettings } from 'src/container/family.wallet/FamilyWalletSettings';
import { OnboardingFamilyWallet } from 'src/container/family.wallet/OnboardingFamilyWallet';
import { ViewFamilyWallet } from 'src/container/family.wallet/ViewFamilyWallet';
import HelpAndSupportV2 from 'src/v2/features/helpCenter/screens/landing';
import CreateCardTicket from 'src/container/helpAndSupport/cards';
import MarkdownView from 'src/container/helpAndSupport/components/MarkdownView';
import HelpAndSupport_SuccessPage from 'src/container/helpAndSupport/components/successPage';
import CreateTicket from 'src/container/helpAndSupport/CreateSupportTicket';
import Fraud from 'src/container/helpAndSupport/fraud';
import InternationalTransferTicket from 'src/container/helpAndSupport/InternationalTransfer';
import CreateLocalTransferTicket from 'src/container/helpAndSupport/localTransfer';
import SupportTickets from 'src/container/helpAndSupport/supporttickets';
import ReopenTicket from 'src/container/helpAndSupport/supporttickets/components/ReopenTicket';
import TicketDetails from 'src/container/helpAndSupport/supporttickets/components/TicketDetails';
import WalletManagementMain from 'src/container/helpAndSupport/walletManagment';
import { MissionDashboard } from 'src/container/mission.dashboard';
import ProofViewModal from 'src/container/mission.dashboard/ProofViewModal';
import { MultiStepMissions } from 'src/container/parentControlDashboard/FamilyMission/MultiStepMissions';

import { Rewards } from 'src/container/rewards';
import MG_WheelGamePlay from 'src/container/rewardsGameMG';
import SearchByService from 'src/container/searchService';
import TadawulPortfolios from 'src/container/tadawul';
import PortfoliosDetails from 'src/container/tadawul/PortfoliosDetails';
import TadawulLanding from 'src/container/tadawul/TadawulLanding';
import AmlockForm from 'src/v2/features/transfers/features/beneficiaries/screens/amlockForm';
import { ActivateBeneficiary } from 'src/container/transfer/international/activateBeneficiary';

import InternationalTransferDashboard from 'src/container/transfer/international/dashboard';
import InternationalBeneficiaryDetails from 'src/container/transfer/international/details';
import InternationalBeneficiaryEdit from 'src/container/transfer/international/details/edit';
import { FillBeneficiaryDetailsH2H } from 'src/container/transfer/international/details/fillBeneficiaryDetailsH2H';
import { FillBeneficiaryDetailsTransFast } from 'src/container/transfer/international/details/fillBeneficiaryDetailsTransFast';
import { ViewH2HDetails } from 'src/container/transfer/international/details/viewH2HDetails';
import { ViewMoneyGramDetails } from 'src/container/transfer/international/details/viewMoneyGramDetails';
import { ViewTransFastDetails } from 'src/container/transfer/international/details/viewTransFastDetails';
import { ViewWesternUnionDetails } from 'src/container/transfer/international/details/viewWesternUnionDetails';
import { TermsAndConditions } from 'src/container/transfer/international/newBeneficiary/termsAndConditions';
import { PriceEstimator } from 'src/container/transfer/international/priceEstimator';
import { InternationalTransfer } from 'src/v2/features/transfers/features/internationalTransfer';
import { H2HPriceEstimateResult } from 'src/container/transfer/international/transfer/H2HPriceEstimateResult';
import { MoneyGramPriceEstimateResult } from 'src/container/transfer/international/transfer/moneyGramPriceEstimateResult';
import { UpdatesMGFields } from 'src/container/transfer/international/transfer/updatesMGFields';
import { LocalTransfer } from 'src/container/transfer/local';
import UpdateBirthDate from 'src/v2/features/updateBirthDate';
import CardDisputeTransaction from 'src/v2/features/transactions/screens/disputeTransaction';
import CardDisputeSuccess from 'src/v2/features/transactions/screens/disputeSuccess';
import { MOIRoutes } from 'src/v2/features/sadadMOI/routes/stack';
import { SadadRoutes } from 'src/v2/features/sadad/routes/stack';
import { TelecomRechargeRoutes } from 'src/v2/features/telecom/routes';
import { NotificationCheck } from 'src/routes/notificationCheck';
import {
  getIsKid,
  getIsPrivacyConsent,
  getLoginPendingTermsAndConditionVersion,
  getUserDetails,
} from 'urpay/redux/redux.selectors';
import AdditionalQuestions from 'src/v2/features/eddQuestionnaire/screens/questions';
import { CardsRoutes } from 'src/v2/features/cards/routes/stack';
// LoyaltyScreens
import ChangePasscodeSuccessScreen from 'src/container/changePasscode/SuccessScreen';

import LoyaltyMainPage from 'src/container/loyalty';
import LoyaltyLanding from 'src/container/loyalty/landingPage';
import LoyaltyProfile from 'src/container/loyalty/loyaltyProfile';
import OnBoardingLoyalty from 'src/container/loyalty/onboarding';
import { NotificationsDashboardScreen } from 'src/v2/features/notifications';
import ScratchGame from 'src/v2/features/game.center/screens/scratchGame';

// QR Code Screens
import MyQRCodePage from 'src/container/SacnQR/MyQRCodePage';
import ScanQRCode from 'src/container/SacnQR/ScanQRCode';

// Financial Manager
import FinancialManagerDashboard from 'src/container/financialManager/dashboard';
import TransactionsDetails from 'src/container/financialManager/Transactions/TransactionsDetails';
import TransactionsFilters from 'src/container/financialManager/Transactions/transactionsFilters';
import TransactionsListing from 'src/container/financialManager/Transactions/TransactionsListing';

import EnterAmountRequest from 'src/container/RequestMoneyV2/QRRequest';
import RequestMoneyQR from 'src/container/RequestMoneyV2/QRRequest/RequestMoneyQR';
import URPayTerms from 'src/container/termsConditionsScreen';
import FillBeneficiaryDetailsMoneygram from 'src/container/transfer/international/details/fillBeneficiaryDetailsMoneygram';
import { ViewTransfastLebanonUpdate } from 'src/container/transfer/international/details/viewTransFastLBNUpdate';
import NationalAddress from 'src/container/transfer/international/nationalAddress';
import { CashoutRoutes } from 'src/features/cashout/routes';
import { EidAlFitrGameRoutes } from 'src/features/eidAlFitrGame2025/eidAlFitrGame.routes';
import { EmkanRoutes } from 'src/features/Emkan/route';
import { FamilyRequestRoutes } from 'src/features/familyRequests/routes';
import { NGOFoodPickUpRoutes } from 'src/features/foodpickup/routes';
import { GameCenterRoutes } from 'src/v2/features/game.center/routes/routes.game-center';
import GameRoutes from 'src/features/gameContainer/route.game';
import { MarketplaceRoutes } from 'src/v2/features/marketplace/routes';
import MarketplaceLanding from 'src/v2/features/marketplace/screens/landingPage';
import { GlobalGiftsRoutes } from 'src/v2/features/globalGifts/routes/stack';

import { QattaRoutes } from 'src/v2/features/Qatta/routes/routes.qatta';
import { QattaRoutes as QattaRoutesV1 } from 'src/features/Qatta/routes/qatta.routes';
import { OpenBankingRoutes } from 'src/v2/features/openBanking/routes/stack';

import { DrahimRoutes } from 'src/v2/features/drahim/routes/routes.drahim';

import { TakafulRoutes } from 'src/features/takaful/routes';
import WalkingThiryMinGame from 'src/features/walkingThirtyMinGame/WalkingThiryMinGame.routes';
import kycForm from 'src/v2/features/kycForm';
import { TopupRoutes } from 'src/v2/features/topUp/routes/routes.topup';
import { MultiStepVerifications } from 'src/v2/features/verification';
import {
  AbsherConsentScreen,
  AbsherVerificationScreen,
} from 'src/v2/features/absher';
import Dashboard from 'src/v2/features/dashboard';
import CustomizeDashboard from '../features/dashboard/screens/customizeDashboard';
import CustomizeServices from '../features/dashboard/screens/customizeServices';
import { LocalTransferRoutes } from '../features/transfers/features/localTransfers/routes/routes.localTransfers';
import TransfersDashboard from '../features/transfers/screens/transfersDashboard';
import BottomNavigationController from './bottomNavigationController';
import TransactionsList from '../features/transactions/screens/transactionsList';
import {
  TransactionsGame,
  TransactionsGamesList,
} from 'src/features/transactionsGame/screens';
import transactionsDetails from '../features/transactions/screens/transactionsDetails';
import {
  MoneygramAmend,
  MoneygramCancel,
  MoneygramResolve,
  TransfastResolve,
  TransfastAmend,
  TransfastCancel,
  TransactionsQattaGroups,
  H2HAmend,
  TaxInvoice,
} from '../features/transactions/screens';

import BeneficiariesDashboard from '../features/transfers/features/beneficiaries/routes/routes.beneficiaries';
import PaymentsTab from 'src/v2/features/sadad/screens/payments';
import LanguageAndThemeLandingScreen from '../features/profile/features/languageAndTheme/landing';
import ThemesScreen from '../features/profile/features/languageAndTheme/themes';
import MokafaaPointsLanding from '../features/profile/features/mokafaaPoints/landing';
import MokafaaHistory from '../features/profile/features/mokafaaPoints/history';
import InviteAndEarn from '../features/profile/features/inviteAndEarn';
import ProfileSecurity from 'src/v2/features/profile/features/security';
import DataManagementDashboard from 'src/v2/features/profile/features/dataManagement/screens/dashboard';
import DataManagementPersonalInfo from 'src/v2/features/profile/features/dataManagement/screens/personalInfo';
import ProfileUpdatePersonalInfo from 'src/v2/features/profile/features/dataManagement/screens/updateInfo';
import UpdateIdScreen from 'src/v2/features/profile/features/dataManagement/screens/updateId';
import ProfileDataDeletionRequest from 'src/v2/features/profile/features/dataManagement/screens/deleteDataRequest';
import EnableBiometricScreen from 'src/v2/features/profile/features/security/enableBiometric';
import ChangePasscode from 'src/v2/features/profile/features/changePinCode/oldPasscode';
import EnterNewPinCode from 'src/v2/features/profile/features/changePinCode/newPasscode';
import ConfirmNewPinCode from 'src/v2/features/profile/features/changePinCode/confirmPasscode';
import ChangePinCodeOTP from 'src/v2/features/profile/features/changePinCode/otp';
import ChangePinCodeSuccess from 'src/v2/features/profile/features/changePinCode/success';

// New v2 gift routes
import { GiftRoutes } from 'src/v2/features/gift/routes';
import { W2WTransferRoutes } from '../features/transfers/features/w2w/routes/routes.w2w';
import HoldBalance from 'src/container/dashboard/holdBalance';
import WalletDetails from '../features/walletDetails';
import AccountStatment from '../features/walletDetails/screens/accountStatment';
import CashbackDetails from '../features/walletDetails/screens/cashbackDetails';
import HoldAmounts from '../features/walletDetails/screens/holdAmounts';
import Discover from '../features/discover';
import FamilyWalletDashboard from '../features/familyWallet/screens/familyWalletDashboard';
import {
  MoneyRequestRoutes,
  QRPaymentRoutes,
} from '../features/moneyRequest/routes';
import { FamilyRoutes } from '../features/familyWallet/routes/routes.familyMembers';
import { FamilyRequestsRoutes } from '../features/familyRequests';
import { PremiumRoutes } from 'src/v2/features/premium/routes/stack';
import MissionsList from '../features/kid/mission';
import { AdvanceSalaryRoutes } from 'src/v2/features/advanceSalary/routes';
import PEPFlowScreen from 'src/v2/features/kycForm/screens/pepFlow';
import { HOIBillsRoutes } from 'src/v2/features/hoiBills/routes/stack';
import languageUtil from 'urpay/utils/languageUtil';
import { KycResult } from '../features/kycForm/screens/success';
import {
  UrpayContactsChatContacts,
  UrpayContactsChatConversation,
  UrpayContactsChatList,
  URPAY_CONTACTS_CHAT_ROUTE,
  URPAY_CONTACTS_CHAT_CONTACTS_ROUTE,
  URPAY_CONTACTS_CHAT_CONVERSATION_ROUTE,
} from 'src/v2/features/urpayContactsChat';
import GlobelWalletsScreen from 'src/v2/features/transfers/features/beneficiaries/screens/international/addBeneficiary/globalWallets';
import { BeneficiaryScreens } from 'src/v2/features/transfers/features/beneficiaries';
import AlrajhiTakafulTypes from 'src/v2/features/travelINS/screens/takafulType';
import {TravelINSRoutes} from "src/v2/features/travelINS/routes/stack";
import {VCashRoutes} from 'src/v2/features/vCash/routes/stack';

const Tabs =
  Platform.OS === 'android'
    ? createBottomTabNavigator()
    : createNativeBottomTabNavigator();
// const StackNavigation = createStackNavigator();
const StackNavigation = createNativeStackNavigator();

const FinancialManagerRoutes = () => {
  return (
    <StackNavigation.Navigator
      headerMode={'none'}
      screenOptions={{
        headerShown: false,
      }}
    >
      <StackNavigation.Screen
        name={PRV_Routes.FINANCIAL_MANAGER.FINANCIAL_MANAGER_LANDING}
        component={FinancialManagerDashboard}
      />
      <StackNavigation.Screen
        name={PRV_Routes.FINANCIAL_MANAGER.TRANSACTIONS.TRANSACTIONS_LISTING}
        component={TransactionsListing}
      />
      <StackNavigation.Screen
        name={PRV_Routes.FINANCIAL_MANAGER.TRANSACTIONS.TRANSACTIONS_DETAILS}
        component={TransactionsDetails}
      />
      <StackNavigation.Screen
        name={PRV_Routes.FINANCIAL_MANAGER.TRANSACTIONS.TRANSACTIONS_FILTERS}
        component={TransactionsFilters}
        options={{
          cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
        }}
      />
    </StackNavigation.Navigator>
  );
};

const DashboardRoutes = ({ isKid }) => {
  const IsPrivacyConsent = useSelector(getIsPrivacyConsent);
  const userDetails = useSelector(getUserDetails);
  const shouldShowQuestionnaire = userDetails?.isEDDSurveyRequired === true;

  let initialRouteName = PRV_Routes.DASHBOARD.DASHBOARD;
  if (shouldShowQuestionnaire) {
    initialRouteName = PRV_Routes.DASHBOARD.ADDITIONAL_QUESTIONS;
  } else if (!IsPrivacyConsent) {
    initialRouteName = PRV_Routes.DASHBOARD.TERMS_AND_CONDITIONS;
  }
  return (
    <StackNavigation.Navigator
      screenOptions={{
        headerShown: false,
      }}
      headerMode={'none'}
      gestureEnabled={true}
      initialRouteName={initialRouteName}
    >
      {!IsPrivacyConsent ? (
        <>
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.TERMS_AND_CONDITIONS}
            component={ConsentPolicyUpdate}
            options={{ gestureEnabled: false }}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.CONSENTS_LIST}
            component={ConsentsV1}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.CONSENT_POLICY_UPDATE}
            component={ConsentPolicyUpdate}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.CONSENT_POLICY_VIEW}
            component={ConsentPolicyView}
          />
        </>
      ) : shouldShowQuestionnaire ? (
        <>
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.ADDITIONAL_QUESTIONS}
            component={AdditionalQuestions}
            options={{ gestureEnabled: false }}
          />
        </>
      ) : (
        <>
          <StackNavigation.Screen name={'dashboard'}>
            {() => <Tabbar isKid={isKid} />}
          </StackNavigation.Screen>
          <StackNavigation.Screen name={'Profile'} component={Profile} />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.UPDATE_NAME}
            component={UpdateNameScreen}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.TERMS_AND_CONDITIONS}
            component={ConsentPolicyUpdate}
            options={{ gestureEnabled: false }}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.UPDATE_NAME_LOADING}
            component={UpdateNameLoadingScreen}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.UPDATE_NAME_SUCCESS}
            component={UpdateNameSuccessScreen}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.PROFILE_SECURITY}
            component={ProfileSecurity}
          />
          <StackNavigation.Screen
            name={PRV_Routes.PROFILE.DATA.DASHBOARD}
            component={DataManagementDashboard}
          />
          <StackNavigation.Screen
            name={PRV_Routes.PROFILE.DATA.PERSONAL_INFO}
            component={DataManagementPersonalInfo}
          />
          <StackNavigation.Screen
            name={PRV_Routes.PROFILE.DATA.UPDATE_INFO}
            component={ProfileUpdatePersonalInfo}
          />
          <StackNavigation.Screen
            name={PRV_Routes.PROFILE.DATA.UPDATE_ID}
            component={UpdateIdScreen}
          />
          <StackNavigation.Screen
            name={PRV_Routes.PROFILE.DATA.DELETION_REQUEST}
            component={ProfileDataDeletionRequest}
          />
          <StackNavigation.Screen
            name={PRV_Routes.MORENAV.SETTINGS.ENABLE_BIOMETRIC}
            component={EnableBiometricScreen}
          />
          <StackNavigation.Screen
            name={PRV_Routes.MORENAV.SETTINGS.CHANGE_PASS_CODE}
            component={ChangePasscode}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.CHANGE_PIN_CODE_NEW_PASSCODE}
            component={EnterNewPinCode}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.CHANGE_PIN_CODE_CONFIRM}
            component={ConfirmNewPinCode}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.CHANGE_PIN_CODE_OTP}
            component={ChangePinCodeOTP}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.CHANGE_PIN_SUCCESS}
            component={ChangePinCodeSuccess}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.LANGUAGE_AND_THEME}
            component={LanguageAndThemeLandingScreen}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.THEMES}
            component={ThemesScreen}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.MOKAFAA_POINTS}
            component={MokafaaPointsLanding}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.MOKAFAA_HISTORY}
            component={MokafaaHistory}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.INVITE_AND_EARN}
            component={InviteAndEarn}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.CONSENTS}
            component={ConsentsV2}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.CONSENT_POLICY_VIEW}
            component={ConsentPolicyView}
          />
          <StackNavigation.Screen
            name={PRV_Routes.CARDS.CARDS_DASHBOARD}
            component={CardsRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.PREMIUM.STACK}
            component={PremiumRoutes}
          />
          <StackNavigation.Screen
            name={'ParentKidProfile'}
            component={ParentKidProfile}
          />
          <StackNavigation.Screen
            name={ModalRoutes.TRANSFERS.SEND_MONEY_INTERNATIONAL_PROCESS}
            component={SendMoneyToInternationalBeneficiary}
          />
          <StackNavigation.Screen
            name={'TopUpRoutes'}
            component={TopupRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.CASHOUT.STACK}
            component={CashoutRoutes}
          />

          <StackNavigation.Screen
            component={ParentKidPermissions}
            name={PRV_Routes.DASHBOARD.PARENT_KID_LIMIT}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.MP_NAVIGATION}
            component={MarketplaceRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.GLOBAL_GIFTS.STACK}
            component={GlobalGiftsRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.TRANSFERS.W2W_TRANSFER.W2W_TRANSFER}
            component={W2WTransferRoutes}
          />

          <StackNavigation.Screen
            name={PRV_Routes.MONEY_REQUEST.DASHBOARD}
            component={MoneyRequestRoutes}
          />
          {/* <StackNavigation.Screen
            name={'MarketPlaceContainer'}
            component={MarketPlace}
          /> */}

          {/* <StackNavigation.Screen

            name={PRV_Routes.DASHBOARD.DMP_CONTAINER}
            component={MarketPlaceLanding}
          /> */}
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.ALLCASHBACK}
            component={AllCashback}
          />
          {/* <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.TAX_INVOICE_GENERATE}
        component={TaxInvoiceGenerate}
      /> */}
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.TAX_INVOICE_PDF}
            component={TaxInvoice}
          />
          <StackNavigation.Screen name={'ProfileKYC'} component={kycForm} />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.PEP_FLOW}
            component={PEPFlowScreen}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.RESULT_KYC}
            component={KycResult}
          />
          <StackNavigation.Screen
            name={PublicRoutes.AUTHENTICATION.MultiStepVerifications}
            // options={{presentation: 'modal'}}
            component={MultiStepVerifications}
          />
          <StackNavigation.Screen
            name={PRV_Routes.ABSHER.CONSENT}
            component={AbsherConsentScreen}
            options={{ gestureEnabled: false }}
          />
          <StackNavigation.Screen
            name={PRV_Routes.ABSHER.VERIFICATION}
            component={AbsherVerificationScreen}
          />
          <StackNavigation.Screen
            name={'MultiStepKyc'}
            component={kycForm}
            // options={{presentation: 'modal'}}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.UPDATE_EXPIRED_ID_KYC}
            component={kycForm}
            initialParams={{ expiredIdKYC: true }}
          />
          <StackNavigation.Screen
            name={'Notification'}
            component={NotificationsDashboardScreen}
          />
          <StackNavigation.Screen name={'SendMoney'} component={SendMoney} />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.SEND_MONEY_TO_INTERNATIONAL_BENEFICIARY}
            component={InternationalTransferDashboard}
          />
          {/* <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.ALL_TRANSFERS}
            component={TransactionsList}
          /> */}
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.ALL_TRANSFERS_FILTER}
            component={AllTransfersFilter}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.TRANSACTIONS_GAMES_LIST}
            component={TransactionsGamesList}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.TRANSACTIONS_GAME}
            component={TransactionsGame}
          />
          <StackNavigation.Screen
            name={
              PRV_Routes.DASHBOARD
                .SEND_MONEY_TO_INTERNATIONAL_BENEFICIARY_TRANSFER
            }
            component={InternationalTransfer}
          />
          {/*NEWWWWWW ARQUM*/}
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.SEND_MONEY_TO_LOCAL_BENEFICIARY}
            component={LocalTransfer}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.SEND_MONEY_TO_LOCAL_BENEFICIARY_TRANSFER}
            component={SendMoneyToLocalBeneficiaryProcess}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.WALLET_TO_WALLET}
            component={WalletToWallet}
          />
          <StackNavigation.Screen
            name={'addBeneficiary'}
            component={Beneficiaries_SendMoney}
          />
          {/*<StackNavigation.Screen*/}
          {/*  name={'addBeneficiary_confirm'}*/}
          {/*  component={Beneficiaries_SendMoney_Confirm}*/}
          {/*/>*/}
          <StackNavigation.Screen
            name={'Pages_ContactsList'}
            component={Pages_ContactsList}
          />
          <StackNavigation.Screen
            name={'SendMoney_AddBeneficiary'}
            component={Beneficiaries_SendMoney}
          />
          <StackNavigation.Screen
            name={'addBeneficiary_confirm'}
            component={Beneficiaries_SendMoney_Confirm}
          />
          <StackNavigation.Screen
            name={'addBeneficiary_confirm_otp'}
            component={CreateBeneficiary_OTP}
          />
          <StackNavigation.Screen
            name={'addBeneficiary_confirm_success'}
            component={CreateBeneficiary_Success}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.AllTransactionList}
            component={TransactionsListRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.TRANSACTIONS.TRANSACTIONS_DETAILS}
            component={transactionsDetails}
          />
          <StackNavigation.Screen
            name={PRV_Routes.TRANSACTIONS.QATTA_GROUPS}
            component={TransactionsQattaGroups}
          />
          <StackNavigation.Screen name={'SplitBill'} component={SplitBill} />
          <StackNavigation.Screen
            name={'CameraScan'}
            component={Dashboard_Camera}
          />
          <StackNavigation.Screen
            name={'ProfileLimits'}
            component={Profile_Limits}
          />
          <StackNavigation.Screen
            name={'ProfileManageDevices'}
            component={Profile_ManageDevices}
          />
          <StackNavigation.Screen
            name={'Registration_AbsherVerification_OTP'}
            component={Registration_AbsherVerification_OTP}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.H2H_AMEND}
            component={H2HAmend}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.MONEYGRAM_AMEND}
            component={MoneygramAmend}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.MONEYGRAM_CANCEL}
            component={MoneygramCancel}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.MONEYGRAM_RESOLVE}
            component={MoneygramResolve}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.CHANGE_MOBILE}
            component={ChangeMobile}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.CHANGE_MOBILE_OTP}
            component={ChangeMobileOTP}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.PROFILE_CHANGE_MOBILE_NAFATH}
            component={ProfileChangeMobileNafath}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.PROFILE_CHANGE_MOBILE_SUCCESS}
            component={ProfileChangeMobileSuccess}
          />
          <StackNavigation.Screen
            name={
              PRV_Routes.DASHBOARD.Login_ChangeMobile_AbsherVerification_OTP
            }
            component={Login_ChangeMobile_AbsherVerification_OTP}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.ManageRequest}
            component={ManageRequest_Page}
          />

          {/*new Qatta revamp */}
          <StackNavigation.Screen
            name={PRV_Routes.QATTA}
            component={QattaRoutes}
          />
          <StackNavigation.Screen name="QattaV1" component={QattaRoutesV1} />

          <StackNavigation.Screen
            name={PRV_Routes.OPEN_BANKING}
            component={OpenBankingRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DRAHIM.HOME}
            component={DrahimRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.EXPENSE.ADD_EXPENSE_ADD_CONTACT}
            component={AddExpenseAddContact}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.ADD_NEW_ADDRESS}
            component={NationalAddressScreen}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.ADD_NEW_ADDRESS_GOOGLE}
            component={Addresses_Create_Google}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.ADD_SELA_CARD}
            component={SelaAddNewSelaCard}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.TOPUP_SELA_CARD}
            component={SelaTopupCardEnterAmount}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.SELA_CARD_LIST}
            component={Sela}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.SELA_TOPUP_RESULT}
            component={SelaTopupCardResult}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.ManageRequestFromRequestList}
            component={ManageRequest_Page}
          />
          <StackNavigation.Screen
            name={PRV_Routes.FAMILY_REQUEST.FAMILY_LANDING}
            component={FamilyRequestRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.RequestMoneyDetails}
            component={Requests_RequestDetails}
          />
          <StackNavigation.Screen
            name={PRV_Routes.GROUPS.GROUP_DETAILS}
            component={GroupDetails}
          />
          <StackNavigation.Screen
            name={PRV_Routes.GROUPS.All_GROUPS}
            component={AllGroups}
          />
          <StackNavigation.Screen
            name={PRV_Routes.EIDIYA.EIDIYA}
            component={EidiyaRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.SADAD.SADAD}
            component={SadadRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.SADAD_MOI.STACK}
            component={MOIRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.HOI_BILLS.ROOT}
            component={HOIBillsRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.OFFERS.OFFERS}
            component={OffersRoutes}
          />

          <StackNavigation.Screen
            name={PRV_Routes.ESIM2.ESIM}
            component={ESim2Routes}
          />
          {/*<StackNavigation.Screen
            name={ModalRoutes.REMITTANCE.CREATE_INTERNATIONAL_BENEFICIARY}
            component={AddNewInternationalBeneficiary}
          /> */}
          <StackNavigation.Screen
            name={ModalRoutes.REMITTANCE.INTERNATIONAL_TRANSFER}
            component={InternationalTransfer}
          />
          <StackNavigation.Screen
            name={ModalRoutes.REMITTANCE.INTERNATIONAL_TRANSFER_GAME}
            component={ScratchGame}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REMITTANCE.INTERNATIONAL_BENEFICIARY_DETAILS}
            component={InternationalBeneficiaryDetails}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REMITTANCE.EDIT_INTERNATIONAL_BENEFICIARY}
            component={InternationalBeneficiaryEdit}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REMITTANCE.ACTIVATE_BENEFICIARY}
            component={ActivateBeneficiary}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REMITTANCE.H2H_BENEFICIARY_DETAILS_FORM}
            component={FillBeneficiaryDetailsH2H}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REMITTANCE.CANCEL_TRANSFAST}
            component={TransfastCancel}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REMITTANCE.AMEND_TRANSFAST}
            component={TransfastAmend}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REMITTANCE.TRANSFAST_MANUAL_RESOLVE}
            component={TransfastResolve}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REMITTANCE.MONEYGRAM_BENEFICIARY_DETAILS_FORM}
            component={FillBeneficiaryDetailsMoneygram}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REMITTANCE.TRANSFAST_BENEFICIARY_DETAILS_FORM}
            component={FillBeneficiaryDetailsTransFast}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REMITTANCE.TRANSFAST_BENEFICIARY_DETAILS_VIEW_FORM}
            component={ViewTransFastDetails}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REMITTANCE.WU_BENEFICIARY_DETAILS}
            component={ViewWesternUnionDetails}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REMITTANCE.H2H_BENEFICIARY_DETAILS}
            component={ViewH2HDetails}
          />
          <StackNavigation.Screen
            name={ModalRoutes.REMITTANCE.MONEYGRAM_BENEFICIARY_DETAILS}
            component={ViewMoneyGramDetails}
          />
          <StackNavigation.Screen
            name={ModalRoutes.REMITTANCE.TRANSFAST_LEBANON_BENEFICIARY_DETAILS}
            component={ViewTransfastLebanonUpdate}
          />
          <StackNavigation.Screen
            name={ModalRoutes.REMITTANCE.PRICE_ESTIMATOR}
            component={PriceEstimator}
          />
          <StackNavigation.Screen
            name={
              ModalRoutes.REMITTANCE
                .INTERNATIONAL_BENEFICIARY_REQUIRED_UPDATE_MG
            }
            component={UpdatesMGFields}
          />
          <StackNavigation.Screen
            name={ModalRoutes.REMITTANCE.NATIONAL_ADDRESS_UPDATE}
            component={NationalAddress}
          />
          <StackNavigation.Screen
            name={'MGSpinTheWheel'}
            component={MG_WheelGamePlay}
          />
          <StackNavigation.Screen
            name={'monyRequest'}
            component={Requests_RequestList}
          />
          <StackNavigation.Screen
            name={PRV_Routes.PAYMENTS.DONATIONS}
            component={Donations}
            // options={{presentation: 'modal'}}
          />
          <StackNavigation.Screen
            name={PRV_Routes.PAYMENTS.DONATIONS_LIST}
            component={CharityList}
            // options={{presentation: 'modal'}}
          />
          <StackNavigation.Screen
            name={ModalRoutes.PAYMENTS.JOOD_ESKAN}
            component={JoodEskan}
          />
          <StackNavigation.Screen
            name={'DisplayMissionDetails'}
            component={DisplayMissionDetails}
            options={{ presentation: 'modal' }}
          />
          <StackNavigation.Screen
            name={'MultiStepMissions'}
            component={MultiStepMissions}
            options={{ presentation: 'modal' }}
          />
          <StackNavigation.Screen
            name={'MissionDashboard'}
            component={MissionDashboard}
          />
          <StackNavigation.Screen
            name={ModalRoutes.GOOGLEADDRESS.ADDRESS_UPDATE_FORM}
            component={AddressUpdateForm}
            options={{ presentation: 'modal' }}
          />
          <StackNavigation.Screen
            name={ModalRoutes.TOPUP.REQUEST_MONEY}
            component={RequestMoneyV2}
            // options={{presentation: 'modal'}}
          />
          <StackNavigation.Screen
            name={PRV_Routes.TRANSFERS.SEND_MONEY_URPAY}
            component={WalletToWallet}
            /*options={{presentation: 'modal'}}*/
          />
          <StackNavigation.Screen
            name={PRV_Routes.TRANSFERS.SEND_MONEY_URPAY_PROCESS}
            component={WalletToWallet}
            /*options={{presentation: 'modal'}}*/
          />
          <StackNavigation.Screen
            name={PRV_Routes.TAKAFUL.TAKAFUL}
            component={TakafulRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.TRAVEL_INS.ROOT}
            component={TravelINSRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.TAKAFUL_ALRAJHI}
            component={AlrajhiTakafulTypes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.URPAY_TERMS}
            component={URPayTerms}
          />
          <StackNavigation.Screen
            name={PRV_Routes.MUSAND.EMPLOYEE_SALARIES}
            component={MusandRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.BENEFICIARIES.ALL}
            component={BeneficiariesDashboard}
          />
          <StackNavigation.Screen
            name={PRV_Routes.TRANSFERS.LOCAL_TRANSFER.LOCAL_TRANSFER}
            component={LocalTransferRoutes}
          />

          <StackNavigation.Screen
            name={PRV_Routes.NGO.FOODPICKUP}
            component={NGOFoodPickUpRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.TELECOM.TELECOM}
            component={TelecomRechargeRoutes}
          />
          <StackNavigation.Screen
            name={'ProofViewModal'}
            component={ProofViewModal}
            // options={{presentation: 'modal'}}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.Emkan}
            component={EmkanRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.GAME_CENTER.GAMES_DASHBOARD}
            component={GameCenterRoutes}
          />
          {/* Old SendGift route - commented out in favor of new GIFT routes */}
          {/* <StackNavigation.Screen
            name={PRV_Routes.SENDGIFT.SEND_GIFT}
            component={SendGift}
          /> */}
          <StackNavigation.Screen
            name={PRV_Routes.GIFT.INTRO}
            component={GiftRoutes}
          />
          {/*<StackNavigation.Screen*/}
          {/*  name={PRV_Routes.DASHBOARD.UploadingEmkanFiles}*/}
          {/*  component={UploadingFiles}*/}
          {/*  options={{presentation: 'modal'}}*/}
          {/*/>*/}
          <StackNavigation.Screen
            name={PRV_Routes.CHANGE_MOBILE.ABSHER_ALERT}
            component={AbsherAlert}
          />
          <StackNavigation.Screen
            name={PRV_Routes.CHANGE_MOBILE.Success}
            component={ProfileChangeMobileSuccess}
          />
          <StackNavigation.Screen
            name={PRV_Routes.TADAWUL.TADAWUL}
            component={TadawulRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.TADAWUL.LANDING}
            component={TadawulLanding}
            options={{
              presentation: 'transparentModal',
            }}
          />
          <StackNavigation.Screen
            name={PRV_Routes.PAYMENTS.DONATIONS_CASHBACK}
            component={CashbackDonation}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REMITTANCE.DISCLAIMER}
            component={TermsAndConditions}
          />
          {/* <StackNavigation.Screen
        name={PRV_Routes.REMITTANCE.MG_PRICE_ESTIMATOR_RESULT}
        component={MoneyGramPriceEstimateResult}
      /> */}
          {/* <StackNavigation.Screen
        name={PRV_Routes.REMITTANCE.H2H_PRICE_ESTIMATOR_RESULT}
        component={H2HPriceEstimateResult}
      /> */}
          <StackNavigation.Screen
            name={PRV_Routes.LOYALTY.LANDING}
            component={LoyaltyLanding}
          />
          <StackNavigation.Screen
            name={PRV_Routes.LOYALTY.ONBOARDING}
            component={OnBoardingLoyalty}
          />
          <StackNavigation.Screen
            name={PRV_Routes.LOYALTY.LOYALTY_PROFILE}
            component={LoyaltyProfile}
          />
          <StackNavigation.Screen
            name={PRV_Routes.LOYALTY.MAINPAGE}
            component={LoyaltyMainPage}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.CREATE_FAMILY_WALLET}
            component={CreateFamilyWallet}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.VIEW_FAMILY_WALLET}
            component={ViewFamilyWallet}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.ONBOARDING_FAMILY_WALLET}
            component={OnboardingFamilyWallet}
            options={{
              cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
            }}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.DISPUTE_TRANSACTION}
            component={CardDisputeTransaction}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.DISPUTE_SUCCESS_SCREEN}
            component={CardDisputeSuccess}
            options={{ gestureEnabled: false }}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.FAMILY_WALLET_DETAILS}
            component={FamilyWalletDetails}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.FAMILY_WALLET_DASHBOARD}
            component={FamilyWalletDashboard}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.FAMILY_WALLET_SETTINGS}
            component={FamilyWalletSettings}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.FAMILY_WALLET_ADD_MONEY}
            component={FamilyWalletAddMoney}
            options={{
              cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
            }}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.FAMILY_WALLET_AUTO_TOPUP}
            component={FamilyWalletAutoTopup}
          />
          <StackNavigation.Screen
            name={PRV_Routes.HELP_AND_SUPPORT.HELP_AND_SUPPORT}
            component={HelpAndSupportV2}
          />
          {/* <StackNavigation.Screen
            name={PRV_Routes.HELP_AND_SUPPORT.CATEGORY_SELECTION}
            component={CategorySelection}
          /> */}
          {/* <StackNavigation.Screen
            name={PRV_Routes.HELP_AND_SUPPORT.CASE_SELECTION}
            component={CaseSelection}
          /> */}
          <StackNavigation.Screen
            name={PRV_Routes.HELP_AND_SUPPORT.CREATE_TICKET}
            component={CreateTicket}
          />
          <StackNavigation.Screen
            name={PRV_Routes.HELP_AND_SUPPORT.SUPPORT_TICKET_SUCCES}
            component={HelpAndSupport_SuccessPage}
          />
          <StackNavigation.Screen
            name={PRV_Routes.HELP_AND_SUPPORT.MARKDOWN_VIEW}
            component={MarkdownView}
          />
          <StackNavigation.Screen
            name={PRV_Routes.HELP_AND_SUPPORT.SUPPORT_TICKET_LIST}
            component={SupportTickets}
          />
          <StackNavigation.Screen
            name={PRV_Routes.HELP_AND_SUPPORT.TICKET_DETAILS}
            component={TicketDetails}
          />
          <StackNavigation.Screen
            name={PRV_Routes.HELP_AND_SUPPORT.REOPEN_TICKET}
            component={ReopenTicket}
          />
          <StackNavigation.Screen name={'frauds'} component={Fraud} />
          <StackNavigation.Screen
            name={'ticketWallet'}
            component={WalletManagementMain}
          />
          <StackNavigation.Screen
            name={'ticketCard'}
            component={CreateCardTicket}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REMITTANCE.MG_PRICE_ESTIMATOR_RESULT}
            component={MoneyGramPriceEstimateResult}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REMITTANCE.H2H_PRICE_ESTIMATOR_RESULT}
            component={H2HPriceEstimateResult}
          />
          <StackNavigation.Screen
            name={'ticketLocalTransfer'}
            component={CreateLocalTransferTicket}
          />
          <StackNavigation.Screen
            name={'internationalTicket'}
            component={InternationalTransferTicket}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REMITTANCE.AMLOCK_FROM}
            component={AmlockForm}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.SEARCH_BY_SERVICE}
            component={SearchByService}
          />
          <StackNavigation.Screen
            name={ModalRoutes.TRANSFERS.SEND_MONEY_LOCAL_PROCESS}
            component={LocalTransfer}
          />
          {Modals()}
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.WALLET_DETAILS}
            component={WalletDetails}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.ACCOUNT_DETAILS}
            component={AccountStatment}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.CASHBACK_DETAILS}
            component={CashbackDetails}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.HOLD_AMOUNTS}
            component={HoldAmounts}
          />
          <StackNavigation.Screen
            name={PRV_Routes.FAMILY_MISSION.FAMILY_MISSION_DASHBOARD}
            component={MissionsList}
          />
          <StackNavigation.Screen
            name={PRV_Routes.FAMILY_MISSION.FAMILY_MISSION_ONBOARDING}
            component={OnboardingFamilyMission}
          />
          <StackNavigation.Screen
            name={PRV_Routes.FAMILY_MISSION.FAMILY_MISSION_DETAILS}
            component={MissionsDetails}
          />
          <StackNavigation.Screen
            name={PRV_Routes.FAMILY_MISSION.FAMILY_MISSION_REWARD_DETAILS}
            component={RewardDetails}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.UPDATE_BIRTH_DATE}
            component={UpdateBirthDate}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.FORCE_FEATURE_UPDATE}
            component={ForceFeatureUpdate}
            options={{ gestureEnabled: false }}
          />
          <StackNavigation.Screen
            name={PRV_Routes.FINANCIAL_MANAGER.FINANCIAL_MANAGER}
            component={FinancialManagerRoutes}
            options={{ gestureEnabled: false }}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.MY_QR_CODE_SCREEN}
            component={MyQRCodePage}
          />
          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.SCAN_QR_CODE_SCREEN}
            component={ScanQRCode}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REQUEST_MONEY_QR.ENTER_AMOUNT}
            component={EnterAmountRequest}
            options={{ gestureEnabled: false }}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REQUEST_MONEY_QR.QR_REQUEST}
            component={RequestMoneyQR}
            options={{ gestureEnabled: false }}
          />
          <StackNavigation.Screen
            name={PRV_Routes.REQUEST_MONEY_QR.SEND_REQUEST_MONEY_CONFIRMATION}
            component={QRPaymentRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.EID_AL_FITR_GAME_2025.EIDIYA_2025}
            component={EidAlFitrGameRoutes}
          />
          <StackNavigation.Screen
            name={PRV_Routes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER}
            component={WalkingThiryMinGame}
          />

          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.ALLHOLDBALANCE}
            component={HoldBalance}
          />

          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.CUSTOMIZE_DASHBOARD}
            component={CustomizeDashboard}
          />

          <StackNavigation.Screen
            name={PRV_Routes.DASHBOARD.CUSTOMIZE_SERVICES}
            component={CustomizeServices}
          />
        </>
      )}
      <StackNavigation.Screen
        name={PublicRoutes.AUTHENTICATION.REGISTRATION_SUCCESS}
        component={RegistrationSuccess}
        options={{ gestureEnabled: false }}
      />
      <StackNavigation.Screen
        name={PRV_Routes.GAME_ROUTES.ONBOARDING}
        component={GameRoutes}
      />

      <StackNavigation.Screen
        name={PRV_Routes.FAMILY_ROUTES.FAMILY}
        component={FamilyRoutes}
      />
      <StackNavigation.Screen
        name={PRV_Routes.V_CASH.ROOT}
        component={VCashRoutes}
      />

      <StackNavigation.Screen
        name={PRV_Routes.FAMILY_REQUESTS_V2.FAMILY_REQUESTS}
        component={FamilyRequestsRoutes}
      />

      <StackNavigation.Screen
        name={PRV_Routes.HELP_CENTER}
        component={HelpCenterNavigator}
      />
      <StackNavigation.Screen
        name={PRV_Routes.ADVANCE_SALARY.STACK}
        component={AdvanceSalaryRoutes}
      />

      <StackNavigation.Screen
        name={URPAY_CONTACTS_CHAT_ROUTE}
        component={UrpayContactsChatList}
      />
      <StackNavigation.Screen
        name={URPAY_CONTACTS_CHAT_CONTACTS_ROUTE}
        component={UrpayContactsChatContacts}
      />
      <StackNavigation.Screen
        name={URPAY_CONTACTS_CHAT_CONVERSATION_ROUTE}
        component={UrpayContactsChatConversation}
      />

      <StackNavigation.Screen
        name={BeneficiaryScreens.INTERNATIONAL_ADD_GLOBAL_WALLET}
        component={GlobelWalletsScreen}
      />
    </StackNavigation.Navigator>
  );
};

const HelpAndSupport = () => {
  return (
    <StackNavigation.Navigator
      screenOptions={{
        headerShown: false,
      }}
      headerMode={'none'}
    >
      <StackNavigation.Screen name={'HelpCenter'} component={HelpCenter} />
      <StackNavigation.Screen name={'FAQ'} component={FAQList} />
    </StackNavigation.Navigator>
  );
};

const SettingScreen = () => {
  return (
    <StackNavigation.Navigator
      screenOptions={{
        headerShown: false,
      }}
      headerMode={'none'}
    >
      <StackNavigation.Screen
        name={PRV_Routes.MORENAV.SETTINGS.SETTINGS}
        component={Settings}
      />
      <StackNavigation.Screen
        name={PRV_Routes.MORENAV.SETTINGS.LANGUAGE}
        component={Language}
      />
      <StackNavigation.Screen
        name={PRV_Routes.MORENAV.SETTINGS.CHANGE_PASS_CODE}
        component={ChangePasscode}
      />
      <StackNavigation.Screen
        name={PRV_Routes.MORENAV.SETTINGS.APPEARANCE}
        component={Appearance}
      />

      <StackNavigation.Screen
        name={'SuccessScreen'}
        component={ChangePasscodeSuccessScreen}
      />
    </StackNavigation.Navigator>
  );
};

const ConsentScreens = () => {
  return (
    <StackNavigation.Navigator
      screenOptions={{
        headerShown: false,
      }}
      headerMode={'none'}
    >
      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.CONSENTS_LIST}
        component={ConsentsV2}
      />
      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.CONSENT_POLICY_UPDATE}
        component={ConsentPolicyUpdate}
      />
      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.CONSENT_POLICY_VIEW}
        component={ConsentPolicyView}
      />
    </StackNavigation.Navigator>
  );
};

//we removed this collection of routes. will check later how to pass the props
const SendMoneyRoutes = (props) => {
  return (
    <StackNavigation.Navigator
      screenOptions={{
        headerShown: false,
      }}
      headerMode={'none'}
    >
      <StackNavigation.Screen
        name={'SendMoney'}
        options={props}
        component={SendMoney}
      />
      <StackNavigation.Screen
        name={'addBeneficiary'}
        component={Beneficiaries_SendMoney}
      />
      <StackNavigation.Screen
        name={'addBeneficiary_confirm'}
        component={Beneficiaries_SendMoney_Confirm}
      />
      <StackNavigation.Screen
        name={'Pages_ContactsList'}
        component={Pages_ContactsList}
      />
    </StackNavigation.Navigator>
  );
};

const TransactionsListRoutes = () => {
  const route = useRoute();
  return (
    <StackNavigation.Navigator
      screenOptions={{
        headerShown: false,
      }}
      headerMode={'none'}
    >
      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.AllTransactionList}
        component={TransactionsList}
        initialParams={route?.params}
      />
      <StackNavigation.Screen
        name={PRV_Routes.TRANSACTIONS.TRANSACTIONS_DETAILS}
        component={transactionsDetails}
      />
      <StackNavigation.Screen
        name={PRV_Routes.TRANSACTIONS.QATTA_GROUPS}
        component={TransactionsQattaGroups}
      />

      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.PROFILE}
        component={Profile}
      />
      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.LANGUAGE_AND_THEME}
        component={LanguageAndThemeLandingScreen}
      />
      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.CONSENTS}
        component={ConsentsV2}
      />
      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.CHANGE_MOBILE}
        component={ChangeMobile}
      />
      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.CHANGE_MOBILE_OTP}
        component={ChangeMobileOTP}
      />
      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.Login_ChangeMobile_AbsherVerification_OTP}
        component={Login_ChangeMobile_AbsherVerification_OTP}
      />
      <StackNavigation.Screen name={'HelpCenter'} component={HelpCenter} />

      <StackNavigation.Screen
        name={PRV_Routes.TRANSACTIONS.SEND_MONEY}
        component={SendMoneyRoutes}
      />
      <StackNavigation.Screen name={'splitBill'} component={SplitBill} />
      <StackNavigation.Screen
        name={'walletTowalletTransfer'}
        component={Card_WalletToWallet}
      />
      <StackNavigation.Screen
        name={'Notification'}
        component={NotificationsDashboardScreen}
      />
      <StackNavigation.Screen
        name={'ProfileLimits'}
        component={Profile_Limits}
      />
      <StackNavigation.Screen
        name={'ProfileManageDevices'}
        component={Profile_ManageDevices}
      />
      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.ADD_NEW_ADDRESS}
        component={NationalAddressScreen}
      />
    </StackNavigation.Navigator>
  );
};

const RequestsList = () => {
  return (
    <StackNavigation.Navigator
      screenOptions={{
        headerShown: false,
      }}
      headerMode={'none'}
    >
      <StackNavigation.Screen
        name={'requestsList'}
        component={Requests_RequestList}
      />
      <StackNavigation.Screen
        name={'requestMoneyDetails'}
        component={Requests_RequestDetails}
      />
      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.ManageRequestFromRequestList}
        component={ManageRequest_Page}
      />
    </StackNavigation.Navigator>
  );
};

const EidiyaRoutes = () => {
  return (
    <StackNavigation.Navigator
      screenOptions={{
        headerShown: false,
      }}
      headerMode={'none'}
    >
      {/* AR disabled */}
      {/*
      <StackNavigation.Screen
        name={PRV_Routes.EIDIYA.EIDIYA_LANDING}
        component={EidiyaAR_LandingPage}
      />

      <StackNavigation.Screen
        name={PRV_Routes.EIDIYA.EIDIYA_AR_LANDING}
        component={EligibilityCheck}
        options={{gestureEnabled: false}}
      />
      */}
      {/* AR disabled */}
      {/*
      <StackNavigation.Screen
        name={PRV_Routes.EIDIYA.EligibilityCheck}
        component={EligibilityCheck}
      />
      <StackNavigation.Screen
        name={PRV_Routes.EIDIYA.EIDIYA_AR_TOUR}
        component={EidiyaAR_Tour}
        options={{gestureEnabled: false}}
      />
      <StackNavigation.Screen
        name={PRV_Routes.EIDIYA.EIDIYA_AR_SELECT_LOCATION}
        component={EidiyaAR_SelectLocation}
        options={{gestureEnabled: false}}
      />
      <StackNavigation.Screen
        name={PRV_Routes.EIDIYA.EIDIYA_AR_GAME}
        component={Eidyia_ARGame}
        options={{gestureEnabled: false}}
      />
      <StackNavigation.Screen
        name={PRV_Routes.EIDIYA.EIDIYA_AR_SUCCESS}
        component={Eidiya_ARGame_Success}
        options={{gestureEnabled: false}}
      />
      <StackNavigation.Screen
        name={PRV_Routes.EIDIYA.EIDIYA_AR_GIFT_DETAILS}
        component={EidiyaAR_GiftDetails}
        options={{gestureEnabled: false}}
      />
      <StackNavigation.Screen name={'AR_History'} component={AR_History} />
      */}
    </StackNavigation.Navigator>
  );
};

const MoreMenuNavRoute = () => {
  return (
    <StackNavigation.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName="discover"
      headerMode={'none'}
    >
      <StackNavigation.Screen name={'discover'} component={Discover} />
      <StackNavigation.Screen name={'morenav'} component={Navigation_MoreNav} />
      <StackNavigation.Screen name={'Chat'} component={Chat} />
      <StackNavigation.Screen name={'Chat_Item'} component={Chat_Item} />
      <StackNavigation.Screen name={'Help'} component={HelpAndSupport} />
      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.SETTINGS}
        component={SettingScreen}
      />
      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.CONSENTS}
        component={ConsentScreens}
      />
      <StackNavigation.Screen
        name={'mainRequestsList'}
        component={RequestsList}
      />
      <StackNavigation.Screen
        name={PRV_Routes.FAMILY_REQUEST.FAMILY_LANDING}
        component={FamilyRequestRoutes}
      />
      <StackNavigation.Screen
        name={PRV_Routes.NGO.PAST_ORDERS}
        component={NGOFoodPickUpPastOrders}
      />
      <StackNavigation.Screen
        name={ModalRoutes.NGO.ORDER_STATUS}
        component={NGOOrderStatus}
        options={{ presentation: 'modal' }}
      />
      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.ADD_NEW_ADDRESS}
        component={NationalAddressScreen}
      />
      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.CHANGE_MOBILE}
        component={ChangeMobile}
      />
      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.CHANGE_MOBILE_OTP}
        component={ChangeMobileOTP}
      />
      <StackNavigation.Screen
        name={'ProfileLimits'}
        component={Profile_Limits}
      />
      <StackNavigation.Screen
        name={'ProfileManageDevices'}
        component={Profile_ManageDevices}
      />
      <StackNavigation.Screen
        name={PRV_Routes.DASHBOARD.PROFILE}
        component={Profile}
      />
      <StackNavigation.Screen
        name={'Notification'}
        component={NotificationsDashboardScreen}
      />
      <StackNavigation.Screen
        name={PRV_Routes.GROUPS.All_GROUPS}
        component={AllGroups}
      />
      <StackNavigation.Screen
        name={'inviteFriend'}
        component={ReferralToFriends}
      />
      <StackNavigation.Screen name={'rewards'} component={Rewards} />
      <StackNavigation.Screen
        name={PRV_Routes.REMITTANCE.DISCLAIMER}
        component={TermsAndConditions}
      />
      <StackNavigation.Screen
        name={PRV_Routes.REMITTANCE.AMLOCK_FROM}
        component={AmlockForm}
      />
      <StackNavigation.Screen
        name={PRV_Routes.REMITTANCE.EDIT_INTERNATIONAL_BENEFICIARY}
        component={InternationalBeneficiaryEdit}
      />
      {Modals()}
    </StackNavigation.Navigator>
  );
};

const Modals = () => {
  return (
    <>
      <StackNavigation.Screen
        name={ModalRoutes.SURVEYS.SURVEY}
        component={Survey}
        options={{
          presentation: 'modal',
        }}
      />
    </>
  );
};

const TadawulRoutes = () => {
  return (
    <StackNavigation.Navigator
      screenOptions={{
        headerShown: false,
      }}
      headerMode={'none'}
    >
      <StackNavigation.Screen
        name={PRV_Routes.TADAWUL.PORTFOLIOS}
        component={TadawulPortfolios}
      />
      <StackNavigation.Screen
        name={PRV_Routes.TADAWUL.DETAILS}
        component={PortfoliosDetails}
      />
    </StackNavigation.Navigator>
  );
};

const PrivateRoutes = [
  {
    name: PRV_Routes.MAIN_TABS.DASHBOARD_HOME,
    component: Dashboard,
    iconName: require('../assets/tabbar/urpay.png'),
    // iconName: 'urpayNav',
    iconName2: 'urpayNav',
    label: 'HomeNavBar1',
    visible: true,
  },
  {
    name: PRV_Routes.MAIN_TABS.PAYMENTS,
    component: PaymentsTab,
    iconName: require('../assets/tabbar/payments.png'),
    // iconName: 'paymentNav',
    iconName2: 'paymentNav',
    label: 'Home.NavBar2',
    visible: true,
    pageKey: Util.Constants.ITEM_ENTITLEMENTS.PAYMENT_CONTAINER,
  },
  {
    iconName: require('../assets/tabbar/transfer.png'),
    // iconName: 'transferNav',
    iconName2: 'transferNav',
    label: 'HomeNavBar3',
    component: TransfersDashboard,
    name: PRV_Routes.MAIN_TABS.TRANSFER,
    pageKey: Util.Constants.ITEM_ENTITLEMENTS.TRANSFER_CONTAINER,
  },
  {
    name: PRV_Routes.MAIN_TABS.MARKET_PLACE,
    component: MarketplaceLanding,
    iconName: require('../assets/tabbar/store.png'),
    iconName2: 'storeNav',
    label: 'HomeNavBar4',
    visible: true,
    pageKey: Util.Constants.ITEM_ENTITLEMENTS.SHOP_CONTAINER,
  },
  {
    name: PRV_Routes.MAIN_TABS.MORENAV,
    iconName: require('../assets/tabbar/discover.png'),
    iconName2: 'discoverNav',
    label: 'General.Discover',
    component: MoreMenuNavRoute,
  },
];

const Tabbar = ({ isKid }) => {
  const { AppStylesV2 } = useTheme();
  let filteredList = null;
  const list = (
    languageUtil.isRTL() ? PrivateRoutes.slice().reverse() : PrivateRoutes
  ).map((navRoute) => {
    return {
      id: navRoute.name,
      label: { key: navRoute.label },
      icon: navRoute.iconName2,
      route: navRoute.name,
      component: navRoute.component,
    };
  });

  if (isKid === true) {
    filteredList = list.filter(
      (route) => route.id !== PRV_Routes.MAIN_TABS.PAYMENTS
    );
  }

  return (
    <Tabs.Navigator
      screenOptions={{
        lazy: true,
        tabBarStyle: { backgroundColor: AppStylesV2.background_light },
        tabBarActiveTintColor: AppStylesV2.content_tabBar,
        tabBarInactiveTintColor: AppStylesV2.neutrals_400,
        tabBarActiveIndicatorColor: AppStylesV2.background_light_accent,
        tabBarLabelVisibilityMode: 'labeled',
      }}
      initialRouteName={PRV_Routes.MAIN_TABS.DASHBOARD_HOME}
      {...(Platform.OS === 'android'
        ? {
            tabBar: (props) => (
              <BottomNavigationController
                {...props}
                navigationItems={isKid === true ? filteredList : list}
              />
            ),
          }
        : {})}
    >
      {(languageUtil.isRTL()
        ? PrivateRoutes.slice().reverse()
        : PrivateRoutes
      ).map((route) => {
        if (isKid === true && route.name === PRV_Routes.MAIN_TABS.PAYMENTS) {
          return null;
        }
        return (
          <Tabs.Screen
            key={route.name}
            name={route.name}
            subName={route.subName}
            options={{
              tabBarIcon: Platform.select({
                ios: {
                  type: 'image',
                  source: route.iconName,
                  tinted: true,
                },
                android: {
                  type: 'materialSymbol',
                  name: 'home',
                },
              }),
              tabBarLabel: i18n.t(route.label),
              headerShown: false,
              pageKey: route.pageKey,
              iconName2: route.iconName2,
            }}
            // options={{
            //   tabBarIcon:
            //     Platform.OS === 'ios'
            //       ? { type: 'image', source: route.iconName, tinted: true }
            //       : undefined,
            //   tabBarLabel: i18n.t(route.label),
            //   headerShown: false,
            //   pageKey: route.pageKey,
            //   iconName2: route.iconName2,
            // }}
            component={route.component}
          />
        );
      })}
    </Tabs.Navigator>
  );
};

//===================== RENDER NAVIGATION COMPONENT ========================
const PrivateNavigation = (props) => {
  const { type, isKid } = props;
  const isTermsAndConditionsPending = useSelector(
    getLoginPendingTermsAndConditionVersion
  );

  return (
    <View style={{ flex: 1 }}>
      <DashboardRoutes isKid={isKid} />
      <GenericModalAlert />
      <NotificationCheck />
      {isTermsAndConditionsPending === null ? <SurveyCheck /> : null}
      {/*==========================================================*/}
    </View>
  );
};

export default PrivateNavigation;
