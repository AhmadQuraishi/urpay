import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

import { SetToast } from 'urpay/redux/redux.actions';
import {
  getUserDetails,
  getUserFamilyPermissions,
  getUserIsIdAboutToExpire,
  getUserIsIdExpired,
  getUserIsKYCValid,
  getUserNumberOfDaysBeforeIdExpiry,
  getUserUpgradeConsumerRules,
} from 'urpay/redux/redux.selectors';

import GameContext from 'src/features/eidAlFitrGame2025/context/GameContext';
import MarketPlaceRoutesList from 'src/features/marketplace/routes/RoutesList';

import { useTheme } from 'src/Theme/useTheme';
import AppContext from 'src/util/AppContext';
import { useIsWalkGameOpened } from 'src/features/walkingThirtyMinGame/utils/useIsWalkGameOpened';

import { PrivateRoutes } from '../routes/RoutesList';
import { Util } from '../util';

const useServiceListKid = (
  { giftRequestCount, requestMoneyRef, isSearch },
  QRToggle,
  openUpdateKycModal
) => {
  const { t } = useTranslation();
  const { AppStylesV2 } = useTheme();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { gameWalkNavigation } = useIsWalkGameOpened();
  const userDetails = useSelector(getUserDetails);
  const familyPermissions = useSelector(getUserFamilyPermissions);
  const upgradeConsumerRules = useSelector(getUserUpgradeConsumerRules);
  const isKycValid = useSelector(getUserIsKYCValid);
  const isIdAboutToExpire = useSelector(getUserIsIdAboutToExpire);
  const numberOfDaysBeforeIdExpiry = useSelector(
    getUserNumberOfDaysBeforeIdExpiry
  );
  const isIdExpired =
    useSelector(getUserIsIdExpired) ||
    (isIdAboutToExpire && numberOfDaysBeforeIdExpiry === 0);

  const featureFlag = Util.RemoteConfig.getFeatureFlags();
  const canUseFeature = (pageKey) => {
    if (!familyPermissions) {
      return false;
    }
    const checkFeatureDisabled = Util.Functions.IsFeatureDisabled(
      familyPermissions,
      pageKey
    );

    if (checkFeatureDisabled) {
      return false;
    }

    let result = Util.Functions.IsItemEntitled(pageKey);

    return result.entitled;
  };
  const handleBlockers = () => {
    if (!isKycValid || !userDetails?.kycDate) {
      openUpdateKycModal();
      return true;
    } else if (upgradeConsumerRules?.requiresNafath) {
      navigation.navigate(PrivateRoutes.DASHBOARD.MultiStepVerifications);
      return true;
    } else if (isIdExpired) {
      dispatch(SetToast(t('FamilyWalletKidID.ErrorMsg'), 'danger'));
      return true;
    }
    return false;
  };

  const handleServiceAction = (type) => () => {
    if (handleBlockers()) {
      return;
    }
    switch (type) {
      case 'TELECOM':
        navigation.navigate(PrivateRoutes.TELECOM.TELECOM);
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
      case 'FOOD_PICKUP':
        navigation.navigate(PrivateRoutes.NGO.FOODPICKUP);
        break;
      case 'DIGITAL_PRODUCTS':
        navigation.navigate(PrivateRoutes.DASHBOARD.DMP_CONTAINER, {
          screen: MarketPlaceRoutesList.DIGITAL.MARKETPLACE_MAIN_PAGE,
          params: { showback: true },
        });
        break;
      case 'SEND_GIFT':
        if (giftRequestCount.current) {
          navigation.navigate(PrivateRoutes.SENDGIFT.SEND_GIFT);
        } else {
          navigation.navigate(PrivateRoutes.SENDGIFT.SEND_GIFT, {
            screen: PrivateRoutes.SENDGIFT.INTRO,
          });
        }
        break;
      case 'ACTIVITIES':
        navigation.navigate(PrivateRoutes.DASHBOARD.SELA_CARD_LIST);
        break;
      case 'QR_SCAN':
        navigation.navigate(PrivateRoutes.DASHBOARD.SCAN_QR_CODE_SCREEN);
        break;
      case 'FAMILY_MISSION':
        navigation.navigate(
          PrivateRoutes.FAMILY_MISSION.FAMILY_MISSION_DASHBOARD
        );
        break;
      case 'ESIM':
        navigation.navigate(PrivateRoutes.TELECOM.TELECOM, {
          screen: PrivateRoutes.TELECOM.ESIM.DASHBOARD,
        });
        break;
    }
  };

  const isArbTier = userDetails?.tierDetails?.code === 'EXTERNAL_FAMILY';

  const servicesList = [
    {
      label: t('Home.Walk30'),
      iconName: 'walking30m',
      iconBG: AppStylesV2.background_light,
      action: gameWalkNavigation,
      pageKey: Util.Constants.ITEM_ENTITLEMENTS.GAME_WALK30,
    },
    {
      iconName: 'Telecom',
      label: t('E-Sim.MainButton'),
      iconBG: AppStylesV2.secondary_yellow,
      action: handleServiceAction('ESIM'),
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
    //   id: 7,
    //   pageKey: Util.Constants.ITEM_ENTITLEMENTS.AR_GAME,
    // },
    {
      label: t('Home.SendGift'),
      iconName: 'EidyaGiftMain',
      iconBG: AppStylesV2.new_color_10,
      action: handleServiceAction('SEND_GIFT'),
      pageKey: Util.Constants.ITEM_ENTITLEMENTS.SEND_GIFT,
      id: 1,
    },

    {
      label: t('sawaRecharge.telecomRecharge'),
      iconName: 'TelecomRecharge',
      iconBG: AppStylesV2.new_color_14,
      action: handleServiceAction('TELECOM'),
      entitlementWrapper: {
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.SAWA_RECHARGE_DASHBOARD_KID,
        action: 'feature',
      },
      id: 7,
      pageKey: Util.Constants.ITEM_ENTITLEMENTS.SAWA_RECHARGE_DASHBOARD,
    },
    // {
    //   label: t('general.digital'),
    //   iconName: 'Controller',
    //   iconBG: AppStylesV2.new_color_23,
    //   action: handleServiceAction('DIGITAL_PRODUCTS'),
    //   pageKey: Util.Constants.ITEM_ENTITLEMENTS.SHOP_DIGITAL_PRODUCTS,
    //   id: 2,
    // },

    {
      label: t('sela.activities'),
      iconName: 'TicketStar',
      iconBG: AppStylesV2.new_color_15,
      action: handleServiceAction('ACTIVITIES'),
      pageKey: Util.Constants.ITEM_ENTITLEMENTS.PAY_ACTIVITIES,
      id: 3,
    },
    {
      label: t('offers.Food'),
      iconName: 'DashboardFoodPickUp',
      iconBG: AppStylesV2.new_color_21,
      action: handleServiceAction('FOOD_PICKUP'),
      pageKey: Util.Constants.ITEM_ENTITLEMENTS.NGO_FOOD_PICKUP,
      id: 4,
    },
    {
      label: t('general.scan'),
      iconName: 'QRIconV2',
      iconBG: 'transparent',
      action: handleServiceAction('QR_SCAN'),
      pageKey: Util.Constants.ITEM_ENTITLEMENTS.PAY_QR,
      id: 5,
    },
    !isArbTier && {
      label: t('FamilyWallets.KidDash.IconicButton6'),
      iconName: 'MissionsLogo',
      iconBG: AppStylesV2.new_color_10,
      action: handleServiceAction('FAMILY_MISSION'),
      pageKey: Util.Constants.ITEM_ENTITLEMENTS.KID_MISSIONS,
      id: 6,
    },
    {
      label: t('Home.ATM'),
      iconName: 'QRIcon',
      iconBG: AppStylesV2.rosePink,
      action: handleServiceAction('QR_CASH_OUT'),
      pageKey: Util.Constants.ITEM_ENTITLEMENTS.QR_CASH_OUT,
      id: 8,
    },
    ...(isSearch
      ? [
          {
            label: t('KidHome.RequestMoney'),
            iconName: 'CirclePlus',
            iconBG: AppStylesV2.secondary_yellow,
            action: () => {
              requestMoneyRef?.current?.open('top');
            },
            pageKey: Util.Constants.ITEM_ENTITLEMENTS.KID_MONEY_REQUEST,
          },
        ]
      : []),
    ...(isSearch
      ? [
          {
            label: t('Home.Section10'),
            iconName: 'AddIssueCard',
            iconBG: AppStylesV2.primary,
            action: () => {
              navigation.navigate(PrivateRoutes.CARDS.CARDS_DASHBOARD, {
                screen: PrivateRoutes.DASHBOARD.CARD_ISSUANCE,
                params: {
                  cardType: 'DIGITAL',
                },
              });
            },
            pageKey: Util.Constants.ITEM_ENTITLEMENTS.CARDS_CONTAINER,
          },
        ]
      : []),
  ];

  const filteredServicesList = servicesList
    .filter((item) => {
      return canUseFeature(item?.pageKey || '');
    })
    .map((value) => {
      return {
        ...value,
        ...featureFlag[value.pageKey],
        action: value.action,
      };
    });

  return { servicesList: filteredServicesList };
};

export default useServiceListKid;
