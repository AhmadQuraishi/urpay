import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DeviceEventEmitter } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import MarketplaceRoutesList from 'src/features/marketplace/routes/RoutesList';
import GameContext from 'src/features/eidAlFitrGame2025/context/GameContext';
import { useIsWalkGameOpened } from 'src/features/walkingThirtyMinGame/utils/useIsWalkGameOpened';
import { useTheme } from 'src/Theme/useTheme';
import API from 'urpay/api';
import { SetIsTabsShowing, SetToast } from 'urpay/redux/redux.actions';
import {
  getFamilyDependentProspects,
  getFamilyMembers,
  getLoyaltyDetails,
  getUserDetails,
  getUserIsAddressFilled,
  getUserPoiNumber,
} from 'urpay/redux/redux.selectors';
import { useCheckFamily } from 'src/hooks/useCheckFamily';
import { mmkvStorage } from './mmkv';
import {
  ModalRoutes,
  PrivateRoutes,
  PrivateRoutes as PRV_Routes,
} from '../routes/RoutesList';
import { Util } from '../util';
import AppContext, { DASHBOARD_SERVICES_KEY } from 'urpay/utils/AppContext';
import { showModal } from 'src/features/dashboard/utils/util';
import { DASHBOARD_MODAL_NAME } from 'src/features/dashboard/constants';
import MarketPlaceRoutesList from 'src/features/marketplace/routes/RoutesList';
import useCheckEsim from './useCheckEsim';
import i18next from 'i18next';

const useServicesList = ({ isSearch = false, topupModelRef }) => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const emkanRef = React.useRef();

  const UserDetails = useSelector(getUserDetails);
  const loyaltyDetails = useSelector(getLoyaltyDetails);
  const isAddressFilled = useSelector(getUserIsAddressFilled);
  const userPOINumber = useSelector(getUserPoiNumber);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [isMokafaaLoading, setIsMokfaaLoading] = React.useState(false);
  const [version, setVersion] = useState(1);
  // const walking30MinGame = Config.getInstance().getConfig();
  // const {getApplications} = useGetApplications();
  const {
    isFamily,
    checkFamily,
    isLoading: isCheckFamilyLoading,
    isProspect,
  } = useCheckFamily();
  const familyMembers = useSelector(getFamilyMembers);
  const familyDependentProspects = useSelector(getFamilyDependentProspects);

  useEffect(() => {
    const removeEvent = DeviceEventEmitter.addListener(
      DASHBOARD_SERVICES_KEY,
      (data) => {
        console.log(
          'DeviceEventEmitter',
          DASHBOARD_SERVICES_KEY,
          data,
          version
        );
        setVersion(version + 1);
      }
    );

    return () => {
      removeEvent.remove();
    };
  }, [version]);

  const featureFlags = useMemo(() => {
    return Util.RemoteConfig.getFeatureFlags();
  }, []);
  const { gameWalkNavigation } = useIsWalkGameOpened();
  useEffect(() => {
    checkFamily();
  }, []);
  const { checkEsim, isLoading: isCheckEsimLoading } = useCheckEsim();

  const isServiceEntitled = useCallback((service) => {
    const pageKey = service.pageKey;
    const isUserActive =
      UserDetails.checkUserStatus === Util.Constants.USER_STATUS.ACTIVE;
    if (
      pageKey === Util.Constants.ITEM_ENTITLEMENTS.EIDIYA_2025 &&
      !isUserActive
    ) {
      return false;
    }
    const itemEntitled = Util.Functions.IsItemEntitled(pageKey).entitled;
    return itemEntitled;
  }, []);

  const haveGiftTransactions = async (requestUserRole) => {
    try {
      const response = await API.API_Calls.SendGift.GetGiftRequest({
        limit: 20,
        offset: 0,
        onlyPending: false,
        requestUserRole: requestUserRole,
        isAllRequestsCountRequired: true,
      });
      if (response.withError === true) {
      } else {
        return (
          response.body.totalReceivedRequestsCount > 0 ||
          response.body.totalSentRequestsCount > 0
        );
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
    }
  };

  const getGiftsHistory = async () => {
    try {
      // First try with isSender: true
      const senderResponse = await API.API_Calls.Store.getDMPGiftsHistory({
        isSender: true,
        pageSize: 1,
        currentPage: 1,
      });

      if (senderResponse.withError) {
        return false;
      }

      const hasSenderGifts =
        senderResponse?.body?.total_count > 0 ||
        senderResponse?.body?.items?.length > 0;

      if (hasSenderGifts) {
        return true;
      }

      // If no sender gifts found, try with isSender: false
      const receiverResponse = await API.API_Calls.Store.getDMPGiftsHistory({
        isSender: false,
        pageSize: 1,
        currentPage: 1,
      });

      if (receiverResponse.withError) {
        return false;
      }

      return (
        receiverResponse?.body?.total_count > 0 ||
        receiverResponse?.body?.items?.length > 0
      );
    } catch (error) {
      dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
      return false;
    }
  };

  const navigateActions = async (action) => {
    switch (action) {
      case 'scan':
        navigation.navigate(PrivateRoutes.DASHBOARD.SCAN_QR_CODE_SCREEN);
        break;

      case 'mission':
        navigation.navigate(
          PrivateRoutes.FAMILY_MISSION.FAMILY_MISSION_DASHBOARD
        );
        break;

      case 'digital':
        navigation.navigate(PrivateRoutes.DASHBOARD.DMP_CONTAINER, {
          screen: MarketPlaceRoutesList.MARKETPLACE_MAIN_PAGE,
          params: { showback: true },
        });
        break;

      case 'esim':
        checkEsim();
        break;
      case 'QR_CASH_OUT':
        navigation.navigate(PrivateRoutes.CASHOUT.STACK, {
          screen: AppContext.get(
            Util.Constants.MMKV_KEYS.ATM_QR_CASHOUT_ONBOARDED,
            true
          )
            ? PrivateRoutes.CASHOUT.AMOUNT
            : PrivateRoutes.CASHOUT.TUTORIAL,
        });
        break;
      case 'ngo':
        navigation.navigate(PrivateRoutes.NGO.FOODPICKUP);
        break;
      case 'cardList':
        navigation.navigate(PrivateRoutes.DASHBOARD.SELA_CARD_LIST);
        break;
      case 'Qatta':
        navigation.navigate(PrivateRoutes.QATTA);
        break;
      case 'tel':
        navigation.navigate(PRV_Routes.TELECOM.TELECOM);
        break;
      case 'ViewFamilyWallet': {
        return (Array.isArray(familyMembers) && familyMembers?.length) ||
          familyDependentProspects?.length
          ? navigation.navigate(PrivateRoutes.DASHBOARD.VIEW_FAMILY_WALLET)
          : navigation.navigate(
              PrivateRoutes.DASHBOARD.ONBOARDING_FAMILY_WALLET
            );
      }
      case 'FamilyDashboard':
        return navigation.navigate(PrivateRoutes.DASHBOARD.FamilyDashboard);
        break;
      case 'takaful':
        if (
          UserDetails.consumerStatus === Util.Constants.USER_STATUS.INACTIVE
        ) {
          const item =
            mmkvStorage.getBoolean(Util.Constants.MMKV_KEYS.TAKAFUL) || false;

          navigation.navigate('MultiStepKyc', {
            cb: () => {
              dispatch(SetIsTabsShowing(false));
              navigation.reset({
                index: 1,
                routes: [
                  { name: PRV_Routes.DASHBOARD.DASHBOARD },
                  {
                    name: PRV_Routes.TAKAFUL.TAKAFUL,
                    params: {
                      screen:
                        JSON.parse(item) === true
                          ? PRV_Routes.TAKAFUL.PLANS
                          : PRV_Routes.TAKAFUL.TUTORIAL,
                    },
                  },
                ],
              });
            },
          });
        } else {
          const item =
            mmkvStorage.getBoolean(Util.Constants.MMKV_KEYS.TAKAFUL) || false;

          navigation.navigate(PRV_Routes.TAKAFUL.TAKAFUL, {
            screen:
              JSON.parse(item) === true
                ? PRV_Routes.TAKAFUL.PLANS
                : PRV_Routes.TAKAFUL.TUTORIAL,
          });
        }
        break;
      case 'emkan':
        navigation.navigate(PrivateRoutes.DASHBOARD.Emkan, {
          screen: PrivateRoutes.EMKAN.EMKAN_DASHBOARD,
        });
        break;
      case 'tadawul':
        navigation.navigate(PrivateRoutes.TADAWUL.LANDING);
        break;
      case 'sendGift': {
        const [haveGifts, haveDMPGifts] = await Promise.all([
          haveGiftTransactions(
            API.CONSTANTS.REQUEST_SEND_GIFT_LIST_USER_ROLE.RECEIVER
          ),
          getGiftsHistory(),
        ]);

        console.log('these are here ', haveGifts, haveDMPGifts);

        if (haveGifts || haveDMPGifts) {
          navigation.navigate(PrivateRoutes.SENDGIFT.SEND_GIFT);
        } else {
          navigation.navigate(PrivateRoutes.SENDGIFT.SEND_GIFT, {
            screen: PrivateRoutes.SENDGIFT.INTRO,
          });
        }
        break;
      }
      case 'localTransfer':
        navigation.navigate(ModalRoutes.TRANSFERS.SEND_MONEY_LOCAL_PROCESS);
        break;
      case 'financialManager':
        navigation.navigate(PrivateRoutes.FINANCIAL_MANAGER.FINANCIAL_MANAGER);
        break;
      case 'loyalty':
        if (loyaltyDetails) {
          navigation.navigate(
            loyaltyDetails?.loyaltyDetailsExist
              ? PrivateRoutes.LOYALTY.MAINPAGE
              : PrivateRoutes.LOYALTY.LANDING
          );
        } else {
          showModal(DASHBOARD_MODAL_NAME.LOYALTY);
        }

        break;
    }
  };

  const servicesListV2 = useMemo(() => {
    const servicesList = [
      {
        label: t('Home.Walk30'),
        iconName: 'LiveWellIcon',
        iconBG: AppStylesV2.background_light,
        action: gameWalkNavigation,
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.GAME_WALK30,
      },
      {
        iconName: 'EsimCard',
        label: t('E-Sim.MainButton'),
        iconBG: AppStylesV2.secondary_yellow,
        action: navigateActions.bind(this, 'esim'),
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.ESIM,
        isNew: true,
      },
      {
        label: t('Home.Eidiya2025'),
        iconName: 'sheepGame',
        iconBG: AppStylesV2.background_light,
        action: () => navigation.navigate(PrivateRoutes.GAME_ROUTES.ONBOARDING),
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.GAME_CONTAINER,
        type: 'image',
      },
      {
        label: t('Home.Eidiya2025'),
        iconBG: AppStylesV2.new_color_10,
        action: async () => {
          await GameContext.initializeState();
          navigation.navigate(PrivateRoutes.EID_AL_FITR_GAME_2025.EIDIYA_2025);
        },
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.EIDIYA_2025,
        isNew: true,
      },
      // AR disabled
      // {
      //   label: t('Home.FamilyAR'),
      //   iconName: 'EidyaGiftMain',
      //   iconBG: AppStylesV2.new_color_10,
      //   action: () => navigation.navigate(PrivateRoutes.EIDIYA.EIDIYA),
      //   isNew: true,
      //   id: 10,
      //   pageKey: Util.Constants.ITEM_ENTITLEMENTS.AR_GAME,
      //   needVisitorCheck: true,
      // },
      {
        label: t('Home.Mokafaa'),
        iconName: 'EidyaGiftMain',
        iconBG: AppStylesV2.new_color_11,
        action: navigateActions.bind(this, 'loyalty'),
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.MOKAFAA,
        needVisitorCheck: true,
      },
      {
        label: t('sendMoney.payBillsMOI'),
        iconName: 'dashboard#Security',
        iconBG: AppStylesV2.background_light,
        action: () => {
          navigation.navigate(PrivateRoutes.SADAD.SADAD, {
            screen: PrivateRoutes.SADAD_MOI.SERVICES,
          });
        },
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.MOI,
        needVisitorCheck: true,
      },
      {
        label: t('Home.TrafficViolations'),
        iconName: 'dashboard#TrafficViolations',
        iconBG: AppStylesV2.background_light,
        action: () => {
          navigation.navigate(PrivateRoutes.SADAD.SADAD, {
            screen: PrivateRoutes.SADAD_MOI.VIOLATIONS,
            params: {
              violatorId: userPOINumber,
              withRightIcon: true,
            },
          });
        },
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.TRAFFIC_VIOLATION,
        id: 18,
        isPopular: true,
      },
      {
        label: t('Home.FinancialManager'),
        iconName: 'FinancialManager',
        iconBG: AppStylesV2.new_color_10,
        action: navigateActions.bind(this, 'financialManager'),
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.FINANCIAL_MANAGER,
        needVisitorCheck: true,
      },
      {
        label: t('Home.SendGift'),
        iconName: 'EidyaGiftMain',
        iconBG: AppStylesV2.secondary_yellow,
        action: navigateActions.bind(this, 'sendGift'),
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.SEND_GIFT,
        needVisitorCheck: true,
      },
      {
        iconName: 'international1',
        label: t('beneficiaries.internationalTransfer'),
        iconBG: AppStylesV2.new_color_8,
        iconFill: AppStylesV2.content_inverted,
        type: 'icon',
        action: () => {
          if (!isAddressFilled) {
            AppContext.put(
              Util.Constants.APP_CONTEXT.INTERNATIONAL_TRANSFER_SERVICE_TAPPED,
              true
            );
            showModal(DASHBOARD_MODAL_NAME.NATIONAL_ADDRESS);
            return;
          }
          navigation.navigate(
            PrivateRoutes.DASHBOARD.SEND_MONEY_TO_INTERNATIONAL_BENEFICIARY
          );
        },
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.INTERNATIONAL_TRANSFER,
        needVisitorCheck: true,
      },
      {
        iconName: 'InternationalWalletTransfer',
        label: t('GlobalWalletTtansfer.IconicButton'),
        iconBG: AppStylesV2.new_color_8,
        type: 'icon',
        action: () => {
          if (!isAddressFilled) {
            AppContext.put(
              Util.Constants.APP_CONTEXT.INTERNATIONAL_TRANSFER_SERVICE_TAPPED,
              true
            );
            showModal(DASHBOARD_MODAL_NAME.NATIONAL_ADDRESS);
            return;
          }
          navigation.navigate(
            PrivateRoutes.REMITTANCE.INTERNATIONAL_WALLET_TRANSFER
          );
        },
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.INTERNATIONAL_WALLET_TRANSFER,
        needVisitorCheck: true,
      },
      {
        label: t('Home.Services.IconicButton'),
        iconName: 'dashboard#SadadBills',
        iconBG: AppStylesV2.new_color_12,
        iconFill: AppStylesV2.content_inverted,
        action: () =>
          navigation.navigate(PrivateRoutes.SADAD.SADAD, {
            screen: PrivateRoutes.SADAD.DASHBOARD,
          }),
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.PAY_SADAD,
        needVisitorCheck: true,
      },
      {
        label: t('digitalMarketplace.foodPickUp'),
        iconName: 'DashboardFoodPickUp',
        iconBG: AppStylesV2.new_color_13,
        action: navigateActions.bind(this, 'ngo'),
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.NGO_FOOD_PICKUP,
        needVisitorCheck: false,
      },
      {
        label: t('sawaRecharge.telecomRecharge'),
        iconName: 'Telecom',
        iconBG: AppStylesV2.new_color_14,
        action: navigateActions.bind(this, 'tel'),
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.SAWA_RECHARGE_DASHBOARD,
        needVisitorCheck: false,
      },
      {
        label: t('general.family'),
        iconName: 'DashboardFamily',
        iconBG: AppStylesV2.primary_turquoise,
        iconFill: AppStylesV2.content_inverted,
        action: navigateActions.bind(this, 'ViewFamilyWallet'),
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.FAMILY,
        needVisitorCheck: true,
      },
      {
        label: t('Home.ATM'),
        iconName: 'QRIcon',
        iconBG: AppStylesV2.rosePink,
        iconFill: AppStylesV2.rosePink,
        action: navigateActions.bind(this, 'QR_CASH_OUT'),
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.QR_CASH_OUT,
      },
      {
        label: t('expenses.qatta'),
        iconName: 'SplitArrow',
        iconBG: AppStylesV2.secondary_yellow,
        iconFill: AppStylesV2.content_inverted,
        action: navigateActions.bind(this, 'Qatta'),
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.SPLITWISE,
      },
      {
        label: t('Home.AlrajhiTakaful'),
        iconName: 'CarTakaful',
        iconBG: AppStylesV2.new_color_3,
        action: navigateActions.bind(this, 'takaful'),
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.TAKAFUL,
      },
      {
        label: t('Home.Emkan'),
        iconName: 'DashboardEmkan',
        iconBG: AppStylesV2.new_color_10,
        iconFill: AppStylesV2.content_inverted,
        action: navigateActions.bind(this, 'emkan'),
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.EMKAN,
      },
      {
        label: t('Home.Donations'),
        iconName: 'Heart',
        iconBG: AppStylesV2.new_color_13,
        iconFill: AppStylesV2.content_inverted,
        action: () => {
          navigation.navigate(PrivateRoutes.PAYMENTS.DONATIONS_LIST);
        },
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.DONATIONS,
      },
      {
        label: t('general.activities'),
        iconName: 'TicketStar',
        iconBG: AppStylesV2.new_color_15,
        iconFill: AppStylesV2.new_color_15,
        action: navigateActions.bind(this, 'cardList'),
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.PAY_ACTIVITIES,
      },
      {
        label: t('musand.musand'),
        iconName: 'Musand',
        iconBG: AppStylesV2.new_color_16,
        iconFill: AppStylesV2.content_inverted,
        action: () => {
          navigation.navigate(PrivateRoutes.MUSAND.DASHBOARD);
        },
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.MUSAND,
      },
      {
        label: t('Home.IconicButton3'),
        iconName: 'dashboard#MoneyRequest',
        iconBG: AppStylesV2.new_color_17,
        iconFill: AppStylesV2.content_inverted,
        action: () => {
          navigation.navigate(ModalRoutes.TOPUP.REQUEST_MONEY);
        },
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.MONEY_REQUEST,
      },
      ...(isSearch
        ? [
            {
              label: t('LocalTransfer.IconicButton'),
              iconName: 'LocalTransfer',
              iconBG: AppStylesV2.new_color_18,
              iconFill: AppStylesV2.light,
              action: navigateActions.bind(this, 'localTransfer'),
              enabled: true,
              pageKey: Util.Constants.ITEM_ENTITLEMENTS.PAY_LOCAL_TRANSFER,
            },
          ]
        : []),
      ...(isSearch
        ? [
            {
              label: t('W2W.IconicButton'),
              iconName: 'WalletTransfer',
              iconBG: AppStylesV2.new_color_7,
              iconFill: AppStylesV2.content_inverted,
              action: () => {
                navigation.navigate('SendMoneyToURPay');
              },
              enabled: true,
            },
          ]
        : []),
      ...(isSearch
        ? [
            {
              label: t('HomeNavBar4'),
              iconName: 'StoreLightActive',
              iconBG: AppStylesV2.secondary_purple,
              iconFill: AppStylesV2.content_inverted,
              action: () => {
                navigation.navigate(PRV_Routes.DASHBOARD.DMP_CONTAINER, {
                  screen: MarketplaceRoutesList.MARKETPLACE_MAIN_PAGE,
                  params: { showback: true },
                });
              },
              pageKey: Util.Constants.ITEM_ENTITLEMENTS.SHOP_DIGITAL_PRODUCTS,
            },
          ]
        : []),
      {
        label: t('general.scan'),
        iconName: 'QRIcon',
        iconBG: AppStylesV2.new_color_16,
        action: navigateActions.bind(this, 'scan'),
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.PAY_QR,
        id: 5,
      },
      {
        label: t('FamilyWallets.KidDash.IconicButton6'),
        iconName: 'MissionsLogo',
        iconBG: AppStylesV2.new_color_10,
        action: navigateActions.bind(this, 'mission'),
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.KID_MISSIONS,
        id: 6,
      },
      {
        label: t('general.digital'),
        iconName: 'Controller',
        iconBG: AppStylesV2.new_color_23,
        action: navigateActions.bind(this, 'digital'),
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.SHOP_DIGITAL_PRODUCTS,
        id: 2,
      },
      {
        label: t('AdvanceSalary.IconicButton'),
        iconName: 'dashboard#advanceSalary',
        iconBG: AppStylesV2.new_color_23,
        action: () => {
          navigation.navigate(PRV_Routes.ADVANCE_SALARY.ADVANCE_SALARY);
        },
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.ADVANCE_SALARY,
        id: 8,
      },
    ];

    const customOrdredServices = AppContext.get(DASHBOARD_SERVICES_KEY, true);
    const filteredServicesList = servicesList
      .map((service) => {
        const pageKey = service.pageKey;
        let featureFlag = featureFlags[pageKey];
        const order = customOrdredServices?.[pageKey];

        if (order !== undefined && featureFlag?.order >= 0) {
          featureFlag = { ...featureFlag, order: order };
        }

        return {
          ...service,
          ...featureFlag,
          action: service.action,
          label: i18next.exists(featureFlag?.label)
            ? t(featureFlag.label)
            : service.label,
          enabled: isServiceEntitled(service),
        };
      })
      .filter((item) => {
        return item.enabled;
      })
      .sort((sort1, sort2) => sort1.order - sort2.order);
    return filteredServicesList;
  }, [
    isSearch,
    isAddressFilled,
    isFamily,
    familyMembers,
    familyDependentProspects,
    isProspect,
    featureFlags,
    isServiceEntitled,
    version,
  ]);

  return {
    servicesListV2,
    emkanRef,
    isFamily,
    isCheckFamilyLoading,
    familyDependentProspects,
    isProspect,
    isMokafaaLoading,
    topupModelRef,
    isCheckEsimLoading,
  };
};

export default useServicesList;
