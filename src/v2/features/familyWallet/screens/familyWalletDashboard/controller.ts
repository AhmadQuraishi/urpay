import {useSelector, useDispatch} from 'react-redux';
import {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';

import {FamilyMember} from '../../types/familyMember';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useFamilyMember} from '../../routes/context/familyMemberContext';
import {
  MISSION_ICONS,
  SELECTED_ACCOUNT,
  TOPUP,
} from '../../routes/context/familyConstants';
import {useCallback, useEffect, useRef, useState} from 'react';
import {getFamilyMission} from 'src/database/firestore/managers/Configuration';
import {fetchFamilyProfile} from '../../api';

// dependent prospects have no wallet yet, map them into the FamilyMember shape used by the list
const mapProspectToFamilyMember = (prospect: any): FamilyMember => ({
  consumerId: prospect.prospectId,
  email: null,
  incomeRange: prospect.kycDetails?.incomeRange ?? null,
  // prospect ID expiry/validation is derived from status, there's no dedicated flag like FamilyMemberType has
  isIdExpired: prospect.status === 'NOT_APPLICABLE_ID_EXPIRED',
  isIdValidated: !!prospect.verificationDetails,
  isKYCValid: prospect.kycDetails?.isKYCValid ?? false,
  jobCategory: null,
  kycDate: prospect.kycDetails?.kycUpdateDateAndTime ?? null,
  mobileNumber: prospect.mobileNumber ?? '',
  nameAr: prospect.verificationDetails?.consumerNameAr,
  nameEn: prospect.verificationDetails?.consumerNameEn,
  profilePicture: null,
  showName: true,
  showProfilePicture: false,
  status: prospect.status,
  notifyFamilyHead: null,
  isProspect: true,
  creationDateAndTime: prospect.creationDateAndTime,
  wallets: [
    {
      availableBalance: 0,
      currentBalance: 0,
      tierId: '',
      type: 'CONSUMER',
      walletNumber: '',
      autoTopupDetails: null,
    },
  ],
  freezed: false,
});

const useController = () => {
  const navigation = useNavigation<any>();
  const {dispatch} = useFamilyMember();

  const [version, setVersion] = useState(0);
  const isFirstFocus = useRef(true);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      if (isFirstFocus.current) {
        isFirstFocus.current = false;
        return;
      }
      setVersion(v => v + 1);
    });
    return unsubscribe;
  }, [navigation]);

  const fetchData = useCallback(async (
    request: ListViewRequest
  ): Promise<ListViewResponse<FamilyMember>> => {
    try {
      const response = await fetchFamilyProfile();

      if ((response as any).withError) {
        return {data: [], pagination: {page: 0, pageSize: 0, total: 0}};
      }

      const familyMembers = response.familyMembers ?? [];
      const dependentProspects = (response as any).dependentProspects ?? [];
      const data = [
        ...familyMembers,
        ...dependentProspects.map(mapProspectToFamilyMember),
      ] as unknown as FamilyMember[];

      return {
        data,
        pagination: {
          page: data.length,
          pageSize: data.length,
          total: data.length,
        },
      };
    } catch {
      return {data: [], pagination: {page: 0, pageSize: 0, total: 0}};
    }
  }, []);

  const navToAdd = useCallback(() => {
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.MEMBER_ID);
  }, [navigation]);

  const navToTopUp = useCallback((userDetails: FamilyMember) => {
    dispatch({
      type: TOPUP,
      payload: {
        userDetails: userDetails,
      },
    });
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.TOPUP_AMOUNT);
  }, [dispatch, navigation]);

  const navToMission = useCallback((userDetails: FamilyMember) => {
    dispatch({
      type: SELECTED_ACCOUNT,
      payload: {
        account: userDetails,
      },
    });
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.MISSIONS_DASHBOARD);
  }, []);

  const navToDetails = useCallback((userDetails: FamilyMember) => {
    dispatch({
      type: SELECTED_ACCOUNT,
      payload: {
        account: userDetails,
      },
    });
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.MEMBER_DETAILS);
  }, []);

  const handleMissionIcons = useCallback(async () => {
    try {
      const res = await getFamilyMission();
      dispatch({
        type: MISSION_ICONS,
        payload: res,
      });
    } catch (e) {
      console.warn('Failed to fetch family mission icons', e);
    }
  }, [dispatch]);

  useEffect(() => {
    handleMissionIcons();
  }, [handleMissionIcons]);

  return {fetchData, navToAdd, navToTopUp, navToMission, navToDetails, version};
};

export default useController;
