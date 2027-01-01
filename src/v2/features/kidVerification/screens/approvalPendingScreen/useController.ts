import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import AppContext, { LOGIN_DOB } from 'src/util/AppContext';
import { PublicRoutes } from 'src/v2/routes/RoutesList';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import { removeDevice } from 'src/v2/features/login/utils/loginPreferences';
import { STATUS_CATEGORIES } from 'src/v2/features/familyRequests/constant';
import { getFamilyRequests } from 'src/v2/features/familyRequests/api';
import { FamilyRequestItem } from 'src/v2/features/familyRequests/api/types';

export const useController = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const dispatch = useDispatch();
  const notJuniorSheetRef = useRef<BottomSheetRef>(null);
  const logoutSheetRef = useRef<BottomSheetRef>(null);
  const incorrectPasscodeCounterRef = useRef(0);
  const [unlinking, setUnlinking] = useState(false);
  const [item, setItem] = useState<FamilyRequestItem>(route.params?.item);
  const [loadingItem, setLoadingItem] = useState(false);

  // Reached via a top-level tree swap (index.js), not navigation.navigate,
  // so there's no route param — fetch the pending request ourselves.
  useEffect(() => {
    if (item) return;
    setLoadingItem(true);
    getFamilyRequests({
      requestUserRole: 'REQUESTER',
      limit: 1,
      offset: 0,
      status: 'PENDING',
      statusCategory: 'PENDING',
    })
      .then(({ familyRequests }) => {
        if (familyRequests && familyRequests.length > 0) {
          setItem(familyRequests?.[0]);
          return;
        }
        return getFamilyRequests({
          requestUserRole: 'REQUESTER',
          limit: 1,
          offset: 0,
          status: 'REJECTED',
        }).then(({ familyRequests: rejectedRequests }) => {
          const rejectedItem = rejectedRequests?.find((request) =>
            ['LINK_TO_FAMILY', 'MOBILE_CHANGE'].includes(request.type)
          );
          if (rejectedItem) setItem(rejectedItem);
        });
      })
      .catch((err) => {
        console.error('getFamilyRequests', err);
      })
      .finally(() => setLoadingItem(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item]);

const isRejected = item?.status === 'REJECTED';

  // Matches old's KidRejectionResult.js:32-40 description branching, extended to cover the pending case
  const descriptionText = useMemo(() => {
    if (isRejected) {
      if (item?.lastUpdateReasonCode === '1') return t('NewFWUi.Rejected.Description');
      if (item?.lastUpdateReasonCode === '2') return t('NewFWUi.MatchNum.Description');
      return item?.lastUpdateReason;
    }
    return t('NewFWUi.ParentApproval.Description');
  }, [item, isRejected, t]);

  // Matches old's KidRejectionResult.js:42-47 primary button label branching
  const primaryButtonLabelKey =
    item?.lastUpdateReasonCode === '2'
      ? 'ChangeMobileNumber.Button'
      : 'SendAnotherRequest.Button';

  // Matches old's KidRejectionResult.js:69-78 primary button action branching
  const onPrimaryButtonPress = useCallback(() => {
    if (item?.lastUpdateReasonCode === '2') {
      navigation.navigate(PublicRoutes.AUTHENTICATION.CHANGE_MOBILE_FAMILY);
      return;
    }
    navigation.navigate(
      PublicRoutes.AUTHENTICATION.REGISTRATION_THROUGH_PARENT,
      { hideLeftIcon: true }
    );
  }, [navigation, item]);

  // const item = route.params?.item ?? requests?.[0];

  const onLogOut = useCallback(() => {
    logoutSheetRef.current?.open();
  }, []);

  const onConfirmLogOut = useCallback(async () => {
    setUnlinking(true);
    await removeDevice({ dispatch, navigation, incorrectPasscodeCounterRef });
    setUnlinking(false);
    logoutSheetRef.current?.close();
  }, [dispatch, navigation]);

  const openNotJuniorSheet = useCallback(() => {
    notJuniorSheetRef.current?.open();
  }, []);

  const handleNotJuniorConfirm = useCallback(() => {
    const { unverifiedDateOfBirth, unverifiedDateOfBirthHijri } =
      AppContext.get(LOGIN_DOB) || {};
    notJuniorSheetRef.current?.close();
    navigation.navigate(
      PublicRoutes.AUTHENTICATION.REGISTRATION_DATE_OF_BIRTH,
      {
        unverifiedDateOfBirth,
        unverifiedDateOfBirthHijri,
        hideIcon: true,
        pendingRequest: item,
      }
    );
  }, [navigation, item]);

  return {
    item,
    isLoadingItem: loadingItem && !item,
    isRejected,
    descriptionText,
    primaryButtonLabelKey,
    notJuniorSheetRef,
    logoutSheetRef,
    unlinking,
    onLogOut,
    onConfirmLogOut,
    openNotJuniorSheet,
    handleNotJuniorConfirm,
    onPrimaryButtonPress,
  };
};
