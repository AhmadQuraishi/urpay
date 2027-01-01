import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { IAvatarViewProps } from 'src/v2/components/atoms/avatar';
import {
  getUserFirstNameAndLastNameBasedOnLang,
  getUserMobile,
  getUserTierCode,
} from 'urpay/redux/redux.selectors';
import { IProfileDataViewProps } from '../../components/profileData';
import useMokafaaData from 'src/v2/hooks/useMokafaaData';
import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { useTheme } from 'src/Theme/useTheme';
import { useNavigation } from '@react-navigation/native';
import { PrivateRoutes, ModalRoutes } from 'src/v2/routes/RoutesList';
import { Util } from 'urpay/utils/index';
import { SurveyTemplate } from 'src/api/survey.types';
import API from 'urpay/api';
import { InfoModelRef } from 'src/v2/components/templates/sheets/infoModal';
import codePush from '@code-push-next/react-native-code-push';

const useController = () => {
  const userMobile = useSelector(getUserMobile);
  const tierCode = useSelector(getUserTierCode);
  const fullUserName = useSelector(getUserFirstNameAndLastNameBasedOnLang);
  const { balance, isLoading, isMokafaaEntitled } = useMokafaaData();
  const { AppStylesV2 } = useTheme();
  const navigation = useNavigation<any>();
  const [hiveTrigger, setHiveTrigger] = useState(false);
  const logoutModalRef = useRef<InfoModelRef>(null);
  const [premiumInfo, setPremiumInfo] = useState<any>({});
  const [codePushLabel, setCodePushLabel] = useState<string>('');

  useEffect(() => {
    codePush
      .getUpdateMetadata()
      .then((updateMetadata) => {
        if (updateMetadata?.label) {
          setCodePushLabel(`(${updateMetadata.label})`);
        }
      })
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (tierCode === Util.Constants.TIER_CODES.PREMIUM) {
      getPremiumSubscription();
    }
  }, [tierCode]);

  const getPremiumSubscription = async () => {
    try {
      const response = await API.API_Calls.PremiumV2.getPremiumSubscriptions(
        {}
      );
      if (response.withError) {
        throw response;
      }
      setPremiumInfo(response?.body || {});
    } catch (e: any) {
      console.error({ getPeriodsError: e, message: e?.message });
      setPremiumInfo({});
    }
  };

  const avatar: IAvatarViewProps = useMemo(() => {
    return {
      text: fullUserName,
      size: 'large',
    };
  }, [fullUserName]);

  const isPremium = tierCode === Util.Constants.TIER_CODES.PREMIUM;

  const profileData: IProfileDataViewProps[] = useMemo(() => {
    const data: any[] = [];
    if (
      tierCode === Util.Constants.TIER_CODES.PREMIUM ||
      Util.Functions.IsItemEntitled(
        Util.Constants.ITEM_ENTITLEMENTS.PREMIUM_UPGRADE
      ).entitled
    ) {
      data.push({
        id: '1',
        iconName: 'profilePremium',
        title: isPremium
          ? { key: 'neopPrem.ProPlan.Label1' }
          : { key: 'neoC&P.PremiumE.Title' },
        subTitle: { key: 'neoC&P.PremiumE.Label' },
        ...(isPremium ? { badgeText: { key: 'Completed.Status' } } : {}),
        onPress: () => {
          const screen = isPremium
            ? PrivateRoutes.PREMIUM.SETTINGS
            : PrivateRoutes.PREMIUM.ONBOARDING;
          navigation.navigate(PrivateRoutes.PREMIUM.STACK, {
            screen,
            params: { premiumInfo },
          });
        },
        iconSize: { width: 26, height: 26 },
      });
    }
    if (isMokafaaEntitled) {
      data.push({
        id: '2',
        iconName: 'MokafaaSymbol',
        title: `${balance} Pts`,
        subTitle: { key: 'neopProfile.PersonalDtets.Label3' },
        onPress: () =>
          navigation.navigate(PrivateRoutes.DASHBOARD.MOKAFAA_POINTS),
      });
    }
    data.push({
      id: 'invite',
      iconName: 'profile#invite',
      title: { key: 'neopProfile.PersonalDtets.Label4' },
      subTitle: { key: 'neopProfile.PersonalDtets.Label5' },
      iconColor: AppStylesV2.content_body,
      onPress: () =>
        navigation.navigate(PrivateRoutes.DASHBOARD.INVITE_AND_EARN),
    });

    return data;
  }, [
    balance,
    AppStylesV2,
    navigation,
    isPremium,
    premiumInfo,
    isMokafaaEntitled,
  ]);

  const profileCardDetails: ICellViewProps[] = useMemo(() => {
    const cards: ICellViewProps[] = [
      {
        id: 'kyc',
        title: { key: 'neopProfile.PersonalDtets.Label6' },
        avatar: {
          iconName: 'person#revamp',
          backgroundColor: AppStylesV2.background_light,
          size: 'small',
          fill: AppStylesV2.neutrals_400,
        },
        onPress: () => {
          navigation.navigate(PrivateRoutes.DASHBOARD.MultiStepKyc);
        },
        withArrow: true,
      },
    ];

    const isUpdateNameEnabled = ![
      Util.Constants.TIER_CODES.VISITOR,
      Util.Constants.TIER_CODES.FAMILY,
      Util.Constants.TIER_CODES.EXTERNAL_FAMILY,
    ].includes(tierCode);

    if (isUpdateNameEnabled) {
      cards.push({
        id: 'update_name',
        title: { key: 'neopProfile&Settings.UpName.Header' },
        avatar: {
          iconName: 'person#revamp',
          backgroundColor: AppStylesV2.background_light,
          size: 'small',
          fill: AppStylesV2.neutrals_400,
        },
        onPress: () => {
          navigation.navigate(PrivateRoutes.DASHBOARD.UPDATE_NAME);
        },
        withArrow: true,
      });
    }

    cards.push(
      {
        id: 'address',
        title: { key: 'neopProfile.PersonalDtets.Label7' },
        avatar: {
          iconName: 'locationPin#Revamp',
          backgroundColor: AppStylesV2.background_light,
          size: 'small',
          fill: AppStylesV2.neutrals_400,
        },
        onPress: () => {
          navigation.navigate(PrivateRoutes.DASHBOARD.ADD_NEW_ADDRESS);
        },
        withArrow: true,
      },
      {
        id: 'change_mobile',
        title: { key: 'neopProfile.PersonalDtets.Label8' },
        avatar: {
          iconName: 'mobile#revamp',
          backgroundColor: AppStylesV2.background_light,
          size: 'small',
          fill: AppStylesV2.neutrals_400,
        },
        onPress: () => {
          navigation.navigate(PrivateRoutes.DASHBOARD.CHANGE_MOBILE);
        },
        withArrow: true,
      }
    );

    return cards;
  }, [AppStylesV2, navigation, tierCode]);

  const walletCardDetails: ICellViewProps[] = useMemo(() => {
    return [
      {
        id: '1',
        title: { key: 'neopProfile.PersonalDtets.Label9' },
        avatar: {
          iconName: 'security#revamp',
          backgroundColor: AppStylesV2.background_light,
          size: 'small',
          fill: AppStylesV2.neutrals_400,
        },
        onPress: (id: string, item: any) => {
          navigation.navigate(PrivateRoutes.DASHBOARD.PROFILE_SECURITY);
        },
        withArrow: true,
      },
      {
        id: '2',
        title: { key: 'neopProfile.PersonalDtets.Label10' },
        avatar: {
          iconName: 'theme#revamp',
          backgroundColor: AppStylesV2.background_light,
          size: 'small',
        },
        onPress: (id: string, item: any) => {
          navigation.navigate(PrivateRoutes.DASHBOARD.LANGUAGE_AND_THEME);
        },
        withArrow: true,
      },
      {
        id: '3',
        title: { key: 'RateUrpay.IconicButton' },
        avatar: {
          iconName: 'star#revamp',
          backgroundColor: AppStylesV2.background_light,
          size: 'small',
          fill: AppStylesV2.neutrals_400,
        },

        onPress: () => {
          const isHiveEnabled = Util.Functions.IsItemEntitled(
            Util.Constants.ITEM_ENTITLEMENTS.HIVE_SURVEY
          )?.entitled;
          if (isHiveEnabled) {
            setHiveTrigger(true);
          } else {
            navigation.navigate(ModalRoutes.SURVEYS.SURVEY, {
              templateId: SurveyTemplate.NPS_MONTHLY,
            });
          }
        },
        withArrow: true,
      },
      {
        id: '4',
        title: { key: 'neopProfile.PersonalDtets.Label11' },
        avatar: {
          iconName: 'file#revamp',
          backgroundColor: AppStylesV2.background_light,
          fill: AppStylesV2.neutrals_400,
          size: 'small',
        },
        onPress: (id: string, item: any) => {
          navigation.navigate(PrivateRoutes.DASHBOARD.CONSENTS);
        },
        withArrow: true,
      },
    ];
  }, [AppStylesV2]);

  const onLogOut = useCallback(() => {
    logoutModalRef.current?.open();
  }, []);

  /**
   * Ends the session only. The device stays trusted, so the user lands back on
   * the quick login screen and no unlink SMS is sent. Unlinking the device is a
   * separate action, under Privacy & Security.
   */
  const onConfirmLogOut = useCallback(() => {
    Util.SharedProcess.SessionLogout();
  }, []);

  const navigateToInvite = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.INVITE_AND_EARN);
  }, [navigation]);

  return {
    avatarProps: avatar,
    userPhoneNumber: userMobile,
    userName: fullUserName,
    profileData: profileData,
    profileCardDetails: profileCardDetails,
    walletCardDetails: walletCardDetails,
    onLogOut: onLogOut,
    onConfirmLogOut: onConfirmLogOut,
    logoutModalRef: logoutModalRef,
    isLoading: isLoading,
    hiveTrigger,
    setHiveTrigger,
    navigateToInvite,
    codePushLabel,
  };
};

export default useController;
