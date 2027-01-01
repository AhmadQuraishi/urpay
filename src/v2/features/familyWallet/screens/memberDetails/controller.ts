import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useFamilyMember} from '../../routes/context/familyMemberContext';
import languageUtil from 'urpay/utils/languageUtil';
import {useFocusEffect, useNavigation, useRoute} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {AUTO_TOPUP, SELECTED_ACCOUNT, TOPUP} from '../../routes/context/familyConstants';
import {getFamilyMission as getMission} from '../../api';
import {
  GetFamilyMissionsReqType,
  GetFamilyMissionsResType,
} from 'src/api/family.types';
import { CategoryItem } from '../../api/types';
import { FamilyMember } from '../../types/familyMember';
import useRefreshFamilyList from '../../hooks/useRefreshFamilyList';

const useController = () => {
  const routes: any = useRoute()

  const account : FamilyMember | undefined = routes.params?.payload
  const {
    data: {selectedAccount, missionIcons},
    dispatch,
  } = useFamilyMember();
  const {refreshFamilyList} = useRefreshFamilyList();

  const hasDispatched = useRef(false);
  useEffect(() => {
    if (account && !hasDispatched.current) {
      dispatch({
        type: SELECTED_ACCOUNT,
        payload: { account },
      });
      hasDispatched.current = true;
    }
  }, [account, dispatch]);

  // re-pull this member's data (balance, status, auto-topup, etc.) every time
  // the screen is focused, so returning here after a top-up/mission/freeze
  // doesn't show stale values.
  // refreshFamilyList's own identity changes whenever it updates
  // selectedAccount, so it's called through a ref — keeping the focus
  // effect's callback identity stable avoids re-triggering on every refresh
  const refreshFamilyListRef = useRef(refreshFamilyList);
  refreshFamilyListRef.current = refreshFamilyList;

  useFocusEffect(
    useCallback(() => {
      refreshFamilyListRef.current();
    }, []),
  );

  const wallet = selectedAccount?.wallets?.[0];
  const navigation = useNavigation<any>();

  const userName = useMemo(() => {
    if (!selectedAccount) return '';

    return languageUtil.translate({
      ar: `${selectedAccount?.nameAr?.firstName || ''} ${selectedAccount?.nameAr?.familyName || ''}`,
      en: `${selectedAccount?.nameEn?.firstName || ''} ${selectedAccount?.nameEn?.familyName || ''}`,
    });
  }, [selectedAccount]);

  const walletBalance = wallet?.availableBalance || 0;
  const mobileNumber = selectedAccount?.mobileNumber;
  const status = selectedAccount?.status || '';
  const walletNumber = wallet?.walletNumber;
  const autoTopupDetails = wallet?.autoTopupDetails;

  const statusTag = useMemo(() => {
    switch (status) {
      case 'ACTIVE':
        return {
          type: 'COMPLETED' as const,
          iconName: 'Verified',
          label: {key: 'Verified.Status'},
        };
      case 'INACTIVE':
      // old code groups BLOCKED with INACTIVE under the same tag (see
      // familyMemberMapping in ViewFamilyWallet/mapping.js)
      case 'BLOCKED':
        return {
          type: 'DISABLED' as const,
          iconName: 'NotVerified',
          label: {key: 'NotVerified.Stats'},
        };
      case 'PENDING':
        return {
          type: 'PENDING' as const,
          iconName: undefined,
          label: {key: 'Pending.Status'},
        };
      default:
        return {
          type: 'DISABLED' as const,
          iconName: undefined,
          label: {key: status || 'Unknown'},
        };
    }
  }, [status]);



  const showSection = useMemo(() => {
    if (autoTopupDetails?.frequency && autoTopupDetails?.amount) {
      return true;
    }
    return false;
  }, [autoTopupDetails]);

  const cardDetailsData = useMemo(
    () => [
      {
        id: '1',
        title: {key: 'FWProspect.Profile.Label5'},
        subtitle: wallet?.autoTopupDetails?.frequency || '-',
      },
      {
        id: '2',
        title: {key: 'FWProspect.Profile.Label6'},
        amount: wallet?.autoTopupDetails?.amount?.value || 0,
      },
    ],
    [wallet]
  );

  const actionItems = useMemo(
    () => [
      {
        label: {key: 'AddMoney.IconicButton'},
        iconName: 'Plus',
        onPress: () => {
          dispatch({
            type: TOPUP,
            payload: {
              userDetails: selectedAccount,
            },
          });
          navigation.navigate(PrivateRoutes.FAMILY_ROUTES.TOPUP_AMOUNT);
        },
      },
      {
        label: {key: 'Missions.IconicButton'},
        iconName: 'mission_revamp',
        onPress: () => {
          navigation.navigate(PrivateRoutes.FAMILY_ROUTES.MISSIONS_DASHBOARD);
        },
      },
      {
        label: {key: 'AutoTopup.Button'},
        iconName: 'Schedule#revamp',
        onPress: () => {
          const hasAutoTopup = wallet?.autoTopupDetails?.frequency && wallet?.autoTopupDetails?.amount;
          if(hasAutoTopup){
            navigation.navigate(PrivateRoutes.FAMILY_ROUTES.AUTO_TOPUP_SETTINGS);
          }else{
            dispatch({
              type: AUTO_TOPUP,
              payload: {
                user: selectedAccount,
              },
            });
            navigation.navigate(PrivateRoutes.FAMILY_ROUTES.SCHEDULE_AUTO_TOPUP);
          }
        },
      },
    ],
    [wallet?.autoTopupDetails?.frequency,wallet?.autoTopupDetails?.amount,selectedAccount]
  );


  const navToMissionsDashboard = useCallback(() => {
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.MISSIONS_DASHBOARD);
  }, [navigation]);

  const navToKidSettings = useCallback(() => {
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.KID_SETTINGS);
  }, [navigation]);

  return {
    userName,
    walletBalance,
    mobileNumber,
    status,
    statusTag,
    actionItems,
    cardDetailsData,
    walletNumber,
    showSection,
    navToMissionsDashboard,
    navToKidSettings,
  };
};

export default useController;
