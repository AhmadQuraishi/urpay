import {useCallback, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {
  SetToast,
  setFamilyCount,
  setUserUpgradeConsumerRules,
} from 'urpay/redux/redux.actions';
import {getUserPendingLinkToFamilyRequestsCount} from 'urpay/redux/redux.selectors';
import {ConfirmSheetRef} from 'src/v2/components/templates/sheets/confirmSheet';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useCheckFamily} from 'src/hooks/useCheckFamily';
import {
  updateFamilyRequest,
  getErrorMessage,
  getUpgradeConsumerRules,
} from '../api/familyRequests';
import {FamilyRequestItem} from '../api/familyRequests/types';
import {RejectSheetRef} from '../components/rejectSheet';
import {
  isDelinkType,
  isChangeMobileType,
  getSuccessMessageKey,
  getCancelSuccessMessageKey,
} from '../utils/requestHelpers';

interface UseFamilyRequestActionsParams {
  /** Called after a successful approve/reject/cancel action. */
  onSuccess: () => void;
  /** Extra navigation params merged when routing to the verify-birthdate screen. */
  navigationParams?: Record<string, unknown>;
}

/**
 * Shared approve / reject / cancel logic for family requests.
 * Consumed by both the requests list screen and the request details screen so
 * the action behaviour stays consistent across entry points.
 */
export const useFamilyRequestActions = ({
  onSuccess,
  navigationParams,
}: UseFamilyRequestActionsParams) => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const {t} = useTranslation();
  const {checkFamily} = useCheckFamily();

  const pendingLinkToFamilyRequestsCount = useSelector(
    getUserPendingLinkToFamilyRequestsCount,
  );

  const [selectedItem, setSelectedItem] = useState<FamilyRequestItem | null>(
    null,
  );
  const [actionLoading, setActionLoading] = useState(false);

  const delinkConfirmSheetRef = useRef<ConfirmSheetRef>(null);
  const mobileConfirmSheetRef = useRef<ConfirmSheetRef>(null);
  const rejectConfirmSheetRef = useRef<RejectSheetRef>(null);
  const cancelConfirmSheetRef = useRef<ConfirmSheetRef>(null);

  // ----- Approve -----
  const handleApprove = useCallback(
    (item: FamilyRequestItem) => {
      setSelectedItem(item);

      if (isDelinkType(item.type)) {
        delinkConfirmSheetRef.current?.open();
      } else if (isChangeMobileType(item.type)) {
        mobileConfirmSheetRef.current?.open();
      } else {
        // LINK_TO_FAMILY → navigate to verify birthday
        navigation.navigate(
          PrivateRoutes.FAMILY_ROUTES.VERIFY_CHILD_BIRTHDATE,
          {item, ...navigationParams},
        );
      }
    },
    [navigation, navigationParams],
  );

  const approveRequest = useCallback(
    async (item: FamilyRequestItem) => {
      setActionLoading(true);
      try {
        const response = await updateFamilyRequest({
          familyRequestId: item.id,
          action: 'APPROVE',
        });
        if (response.withError) {
          dispatch(SetToast(getErrorMessage(response.errorCode), 'danger'));
        } else {
          await checkFamily();
          dispatch(SetToast(t(getSuccessMessageKey(item.type)), 'success'));
          onSuccess();
        }
      } catch (e: any) {
        dispatch(SetToast(getErrorMessage(e?.errorCode, e), 'danger'));
      } finally {
        setActionLoading(false);
      }
    },
    [dispatch, t, checkFamily, onSuccess],
  );

  const handleDelinkConfirm = useCallback(() => {
    if (selectedItem) approveRequest(selectedItem);
  }, [selectedItem, approveRequest]);

  const handleMobileConfirm = useCallback(() => {
    if (selectedItem) approveRequest(selectedItem);
  }, [selectedItem, approveRequest]);

  // ----- Reject -----
  const handleReject = useCallback((item: FamilyRequestItem) => {
    setSelectedItem(item);
    rejectConfirmSheetRef.current?.open();
  }, []);

  const confirmReject = useCallback(
    async (reasonCode: string, reason?: string) => {
      if (!selectedItem) return;
      try {
        const response = await updateFamilyRequest({
          familyRequestId: selectedItem.id,
          action: 'REJECT',
          reasonCode,
          reason: reason || undefined,
        });
        if (response.withError) {
          dispatch(SetToast(getErrorMessage(response.errorCode), 'danger'));
        } else {
          if (pendingLinkToFamilyRequestsCount) {
            dispatch(
              setFamilyCount({
                count: pendingLinkToFamilyRequestsCount.count - 1,
                source: 'familyRequests',
              }),
            );
          }
          dispatch(SetToast(t('FWRevamp.RejectSuccess.SuccessMsg'), 'success'));
          onSuccess();
        }
      } catch (e: any) {
        dispatch(SetToast(getErrorMessage(e?.errorCode, e), 'danger'));
      }
    },
    [selectedItem, dispatch, t, pendingLinkToFamilyRequestsCount, onSuccess],
  );

  // ----- Cancel (requester cancels own pending request) -----
  const handleCancel = useCallback((item: FamilyRequestItem) => {
    setSelectedItem(item);
    cancelConfirmSheetRef.current?.open();
  }, []);

  const refreshUpgradeRules = useCallback(async () => {
    try {
      const response = await getUpgradeConsumerRules();
      dispatch(setUserUpgradeConsumerRules(response.body));
    } catch {
      // Non-blocking: rules refresh failure should not break the cancel flow.
    }
  }, [dispatch]);

  const confirmCancel = useCallback(async () => {
    if (!selectedItem) return;
    setActionLoading(true);
    try {
      const response = await updateFamilyRequest({
        familyRequestId: selectedItem.id,
        action: 'CANCEL',
      });
      if (response.withError) {
        dispatch(SetToast(getErrorMessage(response.errorCode), 'danger'));
      } else {
        dispatch(
          SetToast(t(getCancelSuccessMessageKey(selectedItem.type)), 'success'),
        );
        onSuccess();
      }
    } catch (e: any) {
      dispatch(SetToast(getErrorMessage(e?.errorCode, e), 'danger'));
    } finally {
      await refreshUpgradeRules();
      setActionLoading(false);
    }
  }, [selectedItem, dispatch, t, onSuccess, refreshUpgradeRules]);

  return {
    selectedItem,
    actionLoading,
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
