import {useCallback, useMemo, useRef, useState} from 'react';
import {useNavigation} from '@react-navigation/core';
import {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {getFamilyRequests} from '../../api/familyRequests';
import {FamilyRequestItem} from '../../api/familyRequests/types';
import {useFamilyRequestActions} from '../../hooks/useFamilyRequestActions';
import {useKidAccount} from 'src/features/familyRequests/hooks/useKidAccount';
import {STATUS_CATEGORIES, ITEMS_PER_PAGE} from './constants';

const useController = () => {
  const navigation = useNavigation<any>();
  const {isKidAccount} = useKidAccount();

  const totalCountRef = useRef(0);
  const [listVersion, setListVersion] = useState('0');

  const refreshList = useCallback(() => {
    setListVersion(String(Date.now()));
  }, []);

  const {
    selectedItem,
    actionLoading,
    handleApprove,
    delinkConfirmSheetRef,
    handleDelinkConfirm,
    mobileConfirmSheetRef,
    handleMobileConfirm,
    rejectConfirmSheetRef,
    handleReject,
    confirmReject,
    cancelConfirmSheetRef,
    handleCancel,
    confirmCancel,
  } = useFamilyRequestActions({onSuccess: refreshList});

  // ----- Fetch data for ScreenListView -----
  const fetchRequests = useCallback(
    async (
      request: ListViewRequest,
    ): Promise<ListViewResponse<FamilyRequestItem>> => {
      const offsetValue = request.pagination?.offset || 0;
      const currentLoaded = request.pagination?.loaded || 0;
      const statusCategory = request.filter || STATUS_CATEGORIES.PENDING;

      try {
        const response = await getFamilyRequests({
          requestUserRole: isKidAccount ? 'REQUESTER' : 'RECEIVER',
          limit: ITEMS_PER_PAGE,
          offset: offsetValue,
          statusCategory,
        });

        if (response.withError) {
          throw new Error(response.errorCode);
        }

        const records = response.familyRequests || [];
        totalCountRef.current = response.familyRequestsCount ?? 0;

        const newLoaded = currentLoaded + records.length;

        let nextPagination: {offset: number; loaded: number} | null = null;
        if (newLoaded < totalCountRef.current) {
          nextPagination = {
            offset: offsetValue + ITEMS_PER_PAGE,
            loaded: newLoaded,
          };
        }

        return {
          data: records,
          pagination: nextPagination,
        };
      } catch (error: any) {
        throw error;
      }
    },
    [isKidAccount],
  );

  // ----- Tab chips -----
  const chipList = useMemo(
    () => [
      {
        label: {key: 'Pending.Tab'},
        payload: STATUS_CATEGORIES.PENDING,
      },
      {
        label: {key: 'Closed.Tab'},
        payload: STATUS_CATEGORIES.CLOSED,
      },
    ],
    [],
  );

  // ----- Navigate to details -----
  const handleItemPress = useCallback(
    (item: FamilyRequestItem) => {
      navigation.navigate(PrivateRoutes.FAMILY_ROUTES.FAMILY_REQUEST_DETAILS, {
        item,
        onRefresh: refreshList,
      });
    },
    [navigation, refreshList],
  );

  return {
    fetchRequests,
    chipList,
    listVersion,
    isKidAccount,
    selectedItem,
    actionLoading,
    handleItemPress,
    // Approve
    handleApprove,
    delinkConfirmSheetRef,
    handleDelinkConfirm,
    mobileConfirmSheetRef,
    handleMobileConfirm,
    // Reject
    rejectConfirmSheetRef,
    handleReject,
    confirmReject,
    // Cancel
    cancelConfirmSheetRef,
    handleCancel,
    confirmCancel,
  };
};

export default useController;
