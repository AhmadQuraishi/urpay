import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import {SetIsTabsShowing, SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useCheckFamily} from 'src/hooks/useCheckFamily';
import {getFamilyRequests, updateFamilyRequest, getErrorMessage} from '../../api';
import {FamilyRequestItem} from '../../api/types';
import {ITEMS_PER_PAGE, REQUEST_USER_ROLE, STATUS_CATEGORIES} from '../../constant';
import {useKidAccount} from '../../hooks/useKidAccount';
import {isDelinkOrMobileChange} from '../../utils/isDelinkOrMobileChange';
import {successMessage} from '../../utils/successMessage';
import {ApproveRequestRef} from '../../components/approveRequest';
import {RejectFamilyRequestRef} from '../../components/rejectRequest';

const useController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const {t} = useTranslation();
  const {checkFamily} = useCheckFamily();
  const {isKidAccount} = useKidAccount();

  const totalCountRef = useRef(0);
  const [listVersion, setListVersion] = useState('0');
  const [selectedItem, setSelectedItem] = useState<FamilyRequestItem | null>(
    null,
  );

  const rejectSliderRef = useRef<RejectFamilyRequestRef>(null);
  const approvalSliderRef = useRef<ApproveRequestRef>(null);

  const refreshList = useCallback(() => {
    setListVersion(String(Date.now()));
  }, []);

  const onRefreshRequest = useCallback(() => {
    refreshList();
  }, [refreshList]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      dispatch(SetIsTabsShowing(false));
      refreshList();
    });
    return () => {
      dispatch(SetIsTabsShowing(true));
      unsubscribe();
    };
  }, [navigation, dispatch, refreshList]);

  const fetchRequests = useCallback(
    async (
      request: ListViewRequest,
    ): Promise<ListViewResponse<FamilyRequestItem>> => {
      const offsetValue = request.pagination?.offset || 0;
      const currentLoaded = request.pagination?.loaded || 0;
      const statusCategory = request.filter || STATUS_CATEGORIES.PENDING;

      const response = await getFamilyRequests({
        requestUserRole: isKidAccount
          ? REQUEST_USER_ROLE.REQUESTER
          : REQUEST_USER_ROLE.RECEIVER,
        limit: ITEMS_PER_PAGE,
        offset: offsetValue,
        statusCategory: statusCategory as 'PENDING' | 'CLOSED',
        invalidateCache: true,
      });

      if (response.withError) {
        throw new Error(response.errorCode);
      }

      const records = response.familyRequests || [];
      totalCountRef.current = response.familyRequestsCount ?? 0;
      const newLoaded = currentLoaded + records.length;

      const nextPagination =
        newLoaded < totalCountRef.current
          ? {offset: offsetValue + ITEMS_PER_PAGE, loaded: newLoaded}
          : null;

      return {data: records, pagination: nextPagination};
    },
    [isKidAccount],
  );

  const chipList = useMemo(
    () => [
      {label: {key: 'Pending.Tab'}, payload: STATUS_CATEGORIES.PENDING},
      {label: {key: 'Closed.Tab'}, payload: STATUS_CATEGORIES.CLOSED},
    ],
    [],
  );

  const handleRequestReject = useCallback((item: FamilyRequestItem) => {
    setSelectedItem(item);
    rejectSliderRef.current?.open();
  }, []);

  const handleRequestApprove = useCallback(
    (item: FamilyRequestItem) => {
      if (isDelinkOrMobileChange(item?.type)) {
        setSelectedItem(item);
        approvalSliderRef.current?.open();
      } else {
        navigation.navigate(PrivateRoutes.FAMILY_REQUESTS_V2.WALLET_LINKING, {
          item,
          onRefreshRequest,
          selectedTabIndex: 0,
        });
      }
    },
    [navigation, onRefreshRequest],
  );

  const confirmApprove = useCallback(
    async (item: FamilyRequestItem | null) => {
      if (!item || !isDelinkOrMobileChange(item?.type)) return;
      try {
        const response = await updateFamilyRequest({
          familyRequestId: item.id,
          action: 'APPROVE',
        });
        if (response.withError === true) {
          approvalSliderRef.current?.close();
          dispatch(SetToast(getErrorMessage(response.errorCode), 'danger'));
        } else {
          await checkFamily();
          approvalSliderRef.current?.close();
          dispatch(SetToast(t(successMessage(item?.type)), 'success'));
          refreshList();
        }
      } catch (e: any) {
        approvalSliderRef.current?.close();
        dispatch(SetToast(getErrorMessage(e?.errorCode), 'danger'));
      }
    },
    [dispatch, t, checkFamily, refreshList],
  );

  return {
    fetchRequests,
    chipList,
    listVersion,
    selectedItem,
    isKidAccount,
    rejectSliderRef,
    approvalSliderRef,
    handleRequestReject,
    handleRequestApprove,
    confirmApprove,
    refreshList,
    onRefreshRequest,
  };
};

export default useController;
