import * as React from 'react';
import {Dashboard} from '../container/dashboard';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createDrawerNavigator} from '@react-navigation/drawer';
import i18n from '../i18next/i18n';
import {DrawerContent} from '../components/Navigation.DrawerNav/drawerContent';
import TabNavigationContent from '../components/Navigation.TabNav';
import {PrivateRoutes as PRV_Routes} from './RoutesList';
import Profile from '../container/profile';
import {TopupList} from '../container/topup.list';
import {Topup_Success} from '../container/topup.success';
import Profile_KYC from '../container/profile.KYC';
import {Topup_CardManagement} from '../container/topup.cardManagement';
import {Navigation_MoreNav} from '../components/Navigation.moreNav';
import Topup_EnterAmount_V2 from '../container/topup.enterAmount_v2';
import {SendMoney} from '../container/sendMoney';
import {Beneficiaries_SendMoney} from '../container/sendMoney.beneficiaries.create';
import {Util} from '../util';
import {RequestMoney} from '../container/requests.requestMoney';
import {Requests_RequestList} from '../container/requests.requestsList';
import {Notifications} from '../container/notifications';
import {Chat} from '../container/chat';
import {Chat_Item} from '../container/chat/item';
import {TransactionsList} from '../container/transactions.list';
import {TransactionDetails} from '../container/transactions.details';
import Registration_IDVerification from '../container/auth.registration.idVerification';
import {Registration_AbsherVerification_OTP} from '../container/auth.registration.absherVerification.otp';
import {Dashboard_Camera} from '../container/dashboard/camera';
import HelpCenter from '../container/helpCenter';
import {Cards} from '../container/cards';
import {View} from 'react-native';
import {Profile_Limits} from '../container/profile.limits';
import FAQList from '../container/helpCenter.FAQ';
import {Cards_AddNewCard} from '../container/cards.add.selectCard';
import {Cards_Add_SelectTheme} from '../container/cards.add.selectTheme';
import {SplitBill} from '../container/splitBill';
import {Profile_ManageDevices} from '../container/profile.manageDevices';
import {Beneficiaries_SendMoney_Confirm} from '../container/sendMoney.beneficiaries.confirm';
import {CreateBeneficiary_OTP} from '../container/sendMoney.beneficiaries.otp';
import {CreateBeneficiary_Success} from '../container/sendMoney.beneficiaries.success';
import {Requests_RequestDetails} from '../container/requests.requestDetails';
import {Addresses_Create} from '../container/addresses.create';
import {Change_PinCode_OTP} from '../container/cards.changePin.otp';
import {Change_PinCode_OLD_Passcode} from '../container/cards.changePin.oldpasscode';
import {Change_PinCode_NEW_Passcode} from '../container/cards.changePin.newpasscode';
import {Change_PinCode_Passcode_Confirm} from '../container/cards.changePin.passcode.confirmation';
import {Card_Cancel} from '../container/cards.cancelCard';
import {Cancel_Card_Passcode} from '../container/cards.cancelCard.pinCode';
import {Lock_Card} from '../container/cards.lockCard';
import {Requests_BulkRequest} from '../container/requests.bulkRequest';
import {Change_PinCode_Passcode_Success} from '../container/cards.changePin.success';
import {Lock_Card_Passcode} from '../container/cards.lockCard.passCode';
import {Card_PaymentControl} from '../container/cards.paymentControl';
import {Card_SpendingLimitForm} from '../container/cards.paymentControl/spendingLimit';
import {Card_WalletToWallet} from '../container/cards.walletToWallet';
import {Card_RestrictionPeriod} from '../container/cards.paymentControl/restrictionPeriod';
import {Unlock_Card} from '../container/cards.unlockCard';
import {Card_AutoFund} from '../container/cards.autoFund';
import {Card_Dispute_List} from '../container/cards.disputeList';
import {Cards_Transactions} from '../container/cards.transactions';
import {Cards_Transaction_Details} from '../container/cards.transaction.details';
import {MangeCards} from '../container/profile.mangeCards';
import Topup_LoyeltyCards from '../container/toup.loyalty';
//Card_Dispute
import {Card_Dispute} from '../container/cards.dispute';
import {Card_Details} from '../container/cards.detailsNew';
import {Moneygram_Cancel} from '../container/transactions.mgCancel';
import {Mange_Card_Details} from '../container/profile.mangeCards.editCard';
import {Card_Security} from '../container/cards.security';
import {TopupOptions} from '../container/topup.options';
import {Moneygram_Amend} from '../container/transactions.mgAmend';

const Tabs = createBottomTabNavigator();
const StackNavigation = createStackNavigator();
const Drawer = createDrawerNavigator();

const DashboardRoutes = () => {
  return (
    <StackNavigation.Navigator headerMode={'none'}>
      <StackNavigation.Screen name={'dashboard'} component={Dashboard} />
      <StackNavigation.Screen name={'Profile'} component={Profile} />
      <StackNavigation.Screen name={'TopupList'} component={TopupList} />
      <StackNavigation.Screen
        name={'TopupEnterAmount'}
        component={Topup_EnterAmount_V2}
      />
      <StackNavigation.Screen
        name={'TopupLoyaltyCards'}
        component={Topup_LoyeltyCards}
      />
      <StackNavigation.Screen
        name={'TopupCardManage'}
        component={Topup_CardManagement}
      />
      <StackNavigation.Screen name={'TopupSuccess'} component={Topup_Success} />
      <StackNavigation.Screen name={'ProfileKYC'} component={Profile_KYC} />
      <StackNavigation.Screen name={'Notification'} component={Notifications} />
      <StackNavigation.Screen name={'Chat'} component={Chat} />
      <StackNavigation.Screen name={'Chat_Item'} component={Chat_Item} />
      <StackNavigation.Screen name={'SendMoney'} component={SendMoneyRoutes} />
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
        name={'VerificationsList'}
        component={Registration_IDVerification}
      />
      <StackNavigation.Screen
        name={'TransactionsList'}
        component={TransactionsListRoutes}
      />
      <StackNavigation.Screen
        name={'TransactionsDetails'}
        component={TransactionDetails}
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
        name={'ProfileManageCards'}
        component={MangeCards}
      />
      <StackNavigation.Screen
        name={'ProfileManageCardsAddCard'}
        component={Mange_Card_Details}
      />
      <StackNavigation.Screen
        name={'requestMoneyDetails'}
        component={Requests_RequestDetails}
      />
      <StackNavigation.Screen
        name={'Registration_AbsherVerification_OTP'}
        component={Registration_AbsherVerification_OTP}
      />
      <StackNavigation.Screen name={'mgCancel'} component={Moneygram_Cancel} />
      <StackNavigation.Screen name={'mgAmend'} component={Moneygram_Amend} />
    </StackNavigation.Navigator>
  );
};

const HelpAndSupport = () => {
  return (
    <StackNavigation.Navigator headerMode={'none'}>
      <StackNavigation.Screen name={'HelpCenter'} component={HelpCenter} />
      <StackNavigation.Screen name={'FAQ'} component={FAQList} />
    </StackNavigation.Navigator>
  );
};

const SendMoneyRoutes = () => {
  return (
    <StackNavigation.Navigator headerMode={'none'}>
      <StackNavigation.Screen name={'sendMoney'} component={SendMoney} />
      <StackNavigation.Screen
        name={'addBeneficiary'}
        component={Beneficiaries_SendMoney}
      />
      <StackNavigation.Screen
        name={'addBeneficiary_confirm'}
        component={Beneficiaries_SendMoney_Confirm}
      />
    </StackNavigation.Navigator>
  );
};

const TransactionsListRoutes = () => {
  return (
    <StackNavigation.Navigator headerMode={'none'}>
      <StackNavigation.Screen
        name={'transactions'}
        component={TransactionsList}
      />
      <StackNavigation.Screen
        name={'transactionDetails'}
        component={TransactionDetails}
      />
      <StackNavigation.Screen name={'splitBill'} component={SplitBill} />
      <StackNavigation.Screen name={'card_details'} component={Card_Details} />
      <StackNavigation.Screen
        name={'walletTowalletTransfer'}
        component={Card_WalletToWallet}
      />
      <StackNavigation.Screen
        name={'card_security'}
        component={Card_Security}
      />
      <StackNavigation.Screen
        name={'change_pin_otp'}
        component={Change_PinCode_OTP}
      />
      <StackNavigation.Screen
        name={'change_pin_old_passcode'}
        component={Change_PinCode_OLD_Passcode}
      />
      <StackNavigation.Screen
        name={'change_pin_new_passcode'}
        component={Change_PinCode_NEW_Passcode}
      />
      <StackNavigation.Screen
        name={'change_pin_ConfirmPasscode'}
        component={Change_PinCode_Passcode_Confirm}
      />
      <StackNavigation.Screen
        name={'change_pin_success'}
        component={Change_PinCode_Passcode_Success}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.CANCEL_CARD}
        component={Card_Cancel}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.CANCEL_CARD_PASSCODE}
        component={Cancel_Card_Passcode}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.UNLOCK_CARD}
        component={Unlock_Card}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.LOCK_CARD}
        component={Lock_Card}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.LOCK_CARD_PASSCODE}
        component={Lock_Card_Passcode}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.TRANSACTION_DETAILS}
        component={Cards_Transaction_Details}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.ADD_NEW}
        component={Cards_AddNewCard}
      />
      <StackNavigation.Screen
        name={'walletTowalletTransfer'}
        component={Card_WalletToWallet}
      />
      <StackNavigation.Screen
        name={'card_security'}
        component={Card_Security}
      />
      <StackNavigation.Screen
        name={'change_pin_otp'}
        component={Change_PinCode_OTP}
      />
      <StackNavigation.Screen
        name={'change_pin_old_passcode'}
        component={Change_PinCode_OLD_Passcode}
      />
      <StackNavigation.Screen
        name={'change_pin_new_passcode'}
        component={Change_PinCode_NEW_Passcode}
      />
      <StackNavigation.Screen
        name={'change_pin_ConfirmPasscode'}
        component={Change_PinCode_Passcode_Confirm}
      />
      <StackNavigation.Screen
        name={'change_pin_success'}
        component={Change_PinCode_Passcode_Success}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.CANCEL_CARD}
        component={Card_Cancel}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.CANCEL_CARD_PASSCODE}
        component={Cancel_Card_Passcode}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.UNLOCK_CARD}
        component={Unlock_Card}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.LOCK_CARD}
        component={Lock_Card}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.LOCK_CARD_PASSCODE}
        component={Lock_Card_Passcode}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.TRANSACTION_DETAILS}
        component={Cards_Transaction_Details}
      />
    </StackNavigation.Navigator>
  );
};

const CardsListRoutes = () => {
  return (
    <StackNavigation.Navigator headerMode={'none'}>
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.CARDS_LIST}
        component={Cards}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.ADD_NEW}
        component={Cards_AddNewCard}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.ADD_NEW_SELECT_THEME}
        component={Cards_Add_SelectTheme}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.ADD_NEW_ADDRESS}
        component={Addresses_Create}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.CHANGE_PIN_OTP}
        component={Change_PinCode_OTP}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.CHANGE_PIN_OLD_PASSCODE}
        component={Change_PinCode_OLD_Passcode}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.CHANGE_PIN_NEW_PASSCODE}
        component={Change_PinCode_NEW_Passcode}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.CHANGE_PIN_PASSCODE_CONFIRM}
        component={Change_PinCode_Passcode_Confirm}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.CHANGE_PIN_PASSCODE_SUCCESS}
        component={Change_PinCode_Passcode_Success}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.CANCEL_CARD}
        component={Card_Cancel}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.TRANSACTIONS}
        component={Cards_Transactions}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.TRANSACTION_DETAILS}
        component={Cards_Transaction_Details}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.CANCEL_CARD_PASSCODE}
        component={Cancel_Card_Passcode}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.LOCK_CARD_PASSCODE}
        component={Lock_Card_Passcode}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.CARD_AUTOFUND}
        component={Card_AutoFund}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.CARD_DISPUTE}
        component={Card_Dispute}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.CARD_DISPUTE_LIST}
        component={Card_Dispute_List}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.UNLOCK_CARD}
        component={Unlock_Card}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.LOCK_CARD}
        component={Lock_Card}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.PAYMENT_CONTROL}
        component={Card_PaymentControl}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.RESTRICTION_PERIOD}
        component={Card_RestrictionPeriod}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.SPENDING_LIMIT_FORM}
        component={Card_SpendingLimitForm}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.CARD_DETAILS}
        component={Card_Details}
      />

      <StackNavigation.Screen
        name={PRV_Routes.CARDS.CARD_SECURITY}
        component={Card_Security}
      />
      <StackNavigation.Screen
        name={PRV_Routes.CARDS.WALLET_TO_WALLET_TRANFER}
        component={Card_WalletToWallet}
      />
    </StackNavigation.Navigator>
  );
};

const RequestMoneyRoutes = () => {
  return (
    <StackNavigation.Navigator headerMode={'none'}>
      <StackNavigation.Screen
        name={'requestMoney'}
        component={Requests_BulkRequest}
      />
      <StackNavigation.Screen
        name={'bulkRequest'}
        component={Requests_BulkRequest}
      />
    </StackNavigation.Navigator>
  );
};

const RequestsList = () => {
  return (
    <StackNavigation.Navigator headerMode={'none'}>
      <StackNavigation.Screen
        name={'requestsList'}
        component={Requests_RequestList}
      />
      <StackNavigation.Screen
        name={'requestMoneyDetails'}
        component={Requests_RequestDetails}
      />
    </StackNavigation.Navigator>
  );
};

const PrivateRoutes = () => [
  {
    name: 'Dashboard',
    component: DashboardRoutes,
    iconName: 'Home',
    label: i18n.t('general.home'),
    visible: true,
  },
  {
    name: 'Cards',
    component: TransactionsListRoutes,
    iconName: 'MarketPlace',
    label: i18n.t('general.cards'),
    visible: true,
  },
  {
    name: 'RequestMoney',
    component: RequestMoneyRoutes,
    iconName: 'PaymentsArrows',
    label: i18n.t('general.payments'),
    visible: true,
  },
  {
    name: 'TransactionList',
    component: TransactionsListRoutes,
    iconName: 'MarketPlace',
    label: i18n.t('general.marketPlace'),
    visible: true,
  },

  //---
  {
    iconName: 'More',
    label: i18n.t('general.more'),
    component: '',
    name: 'MoreNav',
  },

  {
    iconName: 'GovPayment2',
    label: i18n.t('general.requestList'),
    component: RequestsList,
    name: 'requestsList',
  },
  {
    iconName: 'Cards',
    label: i18n.t('general.transactionsList'),
    component: TransactionsListRoutes,
    name: 'Cardss',
  },
  {
    iconName: 'Accounts',
    label: i18n.t('general.accounts'),
    component: DashboardRoutes,
    name: 'Accounts',
  },
  {
    iconName: 'CardsWithdraw',
    label: i18n.t('general.cashWithdrawal'),
    component: DashboardRoutes,
    name: 'CardsWithdraw',
  },
  // {
  //     iconName: 'Locator',
  //     label: i18n.t('general.locator'),
  //     component: DashboardRoutes,
  //     name: 'Locator',
  // },
  {
    iconName: 'Help',
    label: i18n.t('general.help_support'),
    component: HelpAndSupport,
    name: 'Help',
  },
];

//===================== RENDER NAVIGATION COMPONENT ========================
const PrivateNavigation = (props: {type: 'tab' | 'drawer' | 'stack'}) => {
  const {type} = props;
  if (type === 'tab') {
    return (
      <View style={{flex: 1}}>
        <Tabs.Navigator tabBar={(props) => <TabNavigationContent {...props} />}>
          {PrivateRoutes().map((route, index) => {
            return (
              <Tabs.Screen
                key={route.name}
                name={route.name}
                options={{tabBarIcon: route.iconName, tabBarLabel: route.label}}
                component={route.component}
              />
            );
          })}
        </Tabs.Navigator>
        <TopupOptions />
      </View>
    );
  } else {
    return (
      <Drawer.Navigator drawerContent={(props) => <DrawerContent {...props} />}>
        {PrivateRoutes().map((route, index) => {
          return (
            <Drawer.Screen
              key={route.name}
              name={route.name}
              component={route.component}
            />
          );
        })}
      </Drawer.Navigator>
    );
  }
};

export default PrivateNavigation;
