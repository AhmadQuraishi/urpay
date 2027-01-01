import { PrivateRoutes, ModalRoutes } from 'src/v2/routes/RoutesList';
import { Util } from 'urpay/utils/index';
import { showModal } from 'src/features/dashboard/utils/util';
import { DASHBOARD_MODAL_NAME } from 'src/features/dashboard/constants';
import { mmkvStorage } from 'urpay/hooks';
import AppContext from 'urpay/utils/AppContext';
import { setShouldOpenSheet } from 'src/v2/features/moneyRequest/utils/openSheetFlag';
import { BeneficiaryScreens } from 'src/v2/features/transfers/features/beneficiaries';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';

export const getActionHandlers = ({
  navigation,
  dispatch,
  UserDetails,
  familyMembers,
  familyDependentProspects,
  loyaltyDetails,
  isAddressFilled,
  gameWalkNavigation,
  navigateToGiftEntry,
}) => ({
  scan: () =>
    navigation.navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.W2W_TRANSFER, {
      screen: PrivateRoutes.TRANSFERS.W2W_TRANSFER.QR_CODE,
    }),
  mission: () =>
    navigation.navigate(PrivateRoutes.FAMILY_MISSION.FAMILY_MISSION_DASHBOARD),
  digital: () =>
    // DMP_CONTAINER's registration is commented out in routes.private.js — the
    // marketplace stack is actually mounted under MP_NAVIGATION now, and its
    // main screen name is MarketPlaceRoutesList.MARKETPLACE_MAIN_PAGE
    navigation.navigate(PrivateRoutes.DASHBOARD.MP_NAVIGATION, {
      screen: MarketPlaceRoutesList.MARKETPLACE_MAIN_PAGE,
      params: { showback: true },
    }),
  esim: () =>
    navigation.navigate(PrivateRoutes.ESIM2.ESIM, {
      screen: PrivateRoutes.ESIM2.DASHBOARD,
    }),
  QR_CASH_OUT: () =>
    navigation.navigate(PrivateRoutes.CASHOUT.STACK, {
      screen: AppContext.get(
        Util.Constants.MMKV_KEYS.ATM_QR_CASHOUT_ONBOARDED,
        true
      )
        ? PrivateRoutes.CASHOUT.AMOUNT
        : PrivateRoutes.CASHOUT.TUTORIAL,
    }),
  ViewFamilyWallet: () =>
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.FAMILY, {
      screen: PrivateRoutes.FAMILY_ROUTES.FAMILY_MEMBERS_DASHBOARD,
    }),

  FamilyDashboard: () =>
    navigation.navigate(PrivateRoutes.DASHBOARD.FamilyDashboard),
  takaful: () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.TAKAFUL_ALRAJHI);
  },
  emkan: () =>
    navigation.navigate(PrivateRoutes.DASHBOARD.Emkan, {
      screen: PrivateRoutes.EMKAN.EMKAN_DASHBOARD,
    }),
  tadawul: () => navigation.navigate(PrivateRoutes.TADAWUL.LANDING),
  drahim: () => navigation.navigate(PrivateRoutes.DRAHIM.HOME),
  sendGift: () => {
    // Delegate gift entry logic to dedicated hook (API-based decision)
    navigateToGiftEntry();
  },
  globalGifts: () =>
    navigation.navigate(PrivateRoutes.GLOBAL_GIFTS.STACK, {
      screen: PrivateRoutes.GLOBAL_GIFTS.SELECT_COUNTRY,
    }),
  localTransfer: () =>
    navigation.navigate(ModalRoutes.TRANSFERS.SEND_MONEY_LOCAL_PROCESS),
  financialManager: () =>
    navigation.navigate(PrivateRoutes.FINANCIAL_MANAGER.FINANCIAL_MANAGER),
  openBanking: () => navigation.navigate(PrivateRoutes.OPEN_BANKING),
  loyalty: () =>
    loyaltyDetails
      ? navigation.navigate(
          loyaltyDetails.loyaltyDetailsExist
            ? PrivateRoutes.LOYALTY.MAINPAGE
            : PrivateRoutes.LOYALTY.LANDING
        )
      : showModal(DASHBOARD_MODAL_NAME.LOYALTY),
  gameWalk: gameWalkNavigation,
  payBills: () =>
    navigation.navigate(PrivateRoutes.SADAD_MOI.STACK, {
      screen: PrivateRoutes.SADAD_MOI.MODES,
    }),
  paySadad: () =>
    // @ts-ignore
    navigation.navigate(PrivateRoutes.MAIN_TABS.PAYMENTS, { index: 0 }),
  trafficViolations: () =>
    // @ts-ignore
    navigation.navigate(PrivateRoutes.MAIN_TABS.PAYMENTS, { index: 2 }),
  Qatta: () => navigation.navigate(PrivateRoutes.QATTA),
  tel: () => navigation.navigate(PrivateRoutes.TELECOM.TELECOM),
  ngo: () => navigation.navigate(PrivateRoutes.NGO.FOODPICKUP),
  donations: () => navigation.navigate(PrivateRoutes.PAYMENTS.DONATIONS_LIST),
  cardList: () => navigation.navigate(PrivateRoutes.DASHBOARD.SELA_CARD_LIST),
  musand: () =>
    // @ts-ignore
    navigation.navigate(PrivateRoutes.MAIN_TABS.TRANSFER, {
      initialChip: 'MUSAND',
      refreshKey: Date.now(),
    }),
  requestMoney: () => {
    setShouldOpenSheet(true);
    navigation.navigate(PrivateRoutes.MONEY_REQUEST.DASHBOARD, {
      openSheet: true,
    });
  },
  sheepGame: () => navigation.navigate(PrivateRoutes.GAME_ROUTES.ONBOARDING),
  internationalTransfer: () => {
    if (isAddressFilled === false) {
      showModal(DASHBOARD_MODAL_NAME.NATIONAL_ADDRESS);
      return true;
    } else {
      // @ts-ignore
      navigation.navigate(PrivateRoutes.MAIN_TABS.TRANSFER, {
        initialChip: 'INTERNATIONAL',
        refreshKey: Date.now(),
      });
    }
  },
  globalWallet: () => {
    if (isAddressFilled === false) {
      showModal(DASHBOARD_MODAL_NAME.NATIONAL_ADDRESS);
      return true;
    } else {
      // @ts-ignore
      navigation.navigate(BeneficiaryScreens.INTERNATIONAL_ADD_GLOBAL_WALLET, {
        isGlobalWalletFlow: true,
        openBeneficiaryListAfterSelect: true,
      });
    }
  },
  advanceSalary: () => navigation.navigate(PrivateRoutes.ADVANCE_SALARY.STACK),
  gameCenter: () =>
    navigation.navigate(PrivateRoutes.GAME_CENTER.GAMES_DASHBOARD),
});
