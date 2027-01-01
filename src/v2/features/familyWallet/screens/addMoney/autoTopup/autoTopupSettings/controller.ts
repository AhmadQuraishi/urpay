import {useNavigation} from '@react-navigation/core';
import moment from 'moment';
import {useCallback, useMemo, useState} from 'react';
import {useDispatch} from 'react-redux';
import {
  updateAutoTopupStatus,
  deleteAutoTopup,
} from 'src/v2/features/familyWallet/api';
import {useFamilyMember} from 'src/v2/features/familyWallet/routes/context/familyMemberContext';
import {SELECTED_ACCOUNT} from 'src/v2/features/familyWallet/routes/context/familyConstants';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import languageUtil from 'urpay/utils/languageUtil';
import useRefreshFamilyList from 'src/v2/features/familyWallet/hooks/useRefreshFamilyList';
import {t} from 'i18next';

const useController = () => {
  const {
    data: {selectedAccount},
    dispatch,
  } = useFamilyMember();

  const {nameAr, nameEn, mobileNumber} = selectedAccount ?? {};
  const name = languageUtil.translate({
    ar: `${nameAr?.firstName || ''} ${nameAr?.familyName || ''}`,
    en: `${nameEn?.firstName || ''} ${nameEn?.familyName || ''}`,
  });

  const {autoTopupDetails, walletNumber} = selectedAccount?.wallets?.[0] || {};
  const navigation = useNavigation<any>();
  const handleDispatch = useDispatch();
  const {refreshFamilyList} = useRefreshFamilyList();
  const {lastRunDateAndTime, frequency, amount} = autoTopupDetails ?? {};

  const daysUntilNextPayment = useMemo(() => {
    const now = moment();
    const nextRun = moment(lastRunDateAndTime);

    // For WEEKLY / MONTHLY return days
    const diffDays = nextRun.startOf('day').diff(now.startOf('day'), 'days');
    return diffDays > 0 ? diffDays : 0;
  }, [lastRunDateAndTime, frequency]);

  const [isLoading, setIsLoading] = useState(false);
  const [isCancelOpen, setIsCancelOpen] = useState(false);

  const cardDetailsData = useMemo(
    () => [
      {
        id: '1',
        title: {key: 'FamilyW.Edit.Label2'},
        subtitle: autoTopupDetails?.frequency || '-',
      },
      {
        id: '2',
        title: {key: 'FamilyW.Edit.Label3'},
        subtitle: autoTopupDetails?.timeSlot || '-',
      },
    ],
    [autoTopupDetails]
  );

  // API handler for pausing auto-topup
  const handlePause = useCallback(async () => {
    try {
      setIsLoading(true);
      let response: any | null = null;

      if (autoTopupDetails?.status === 'ACTIVE') {
        // Currently enabled → pause (disable)
        response = await updateAutoTopupStatus({
          id: autoTopupDetails?.id,
          status: 'DISABLE',
        } as any);
      } else {
        // Currently disabled → resume (enable)
        response = await updateAutoTopupStatus({
          id: autoTopupDetails?.id,
          amount: amount?.value,
          durationValue: autoTopupDetails?.day || 0,
          durationType: autoTopupDetails?.frequency,
          timeSlot: autoTopupDetails?.timeSlot,
          status: 'ACTIVE',
        } as any);
      }

      if (response?.withError) {
        throw response;
      }

      // The new status we expect after a successful toggle
      const newStatus =
        autoTopupDetails?.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';

      // Refresh family data — updates Redux + context selectedAccount
      await refreshFamilyList();

      // Force the expected status locally in case the server hasn't propagated yet
      const updatedAccount = JSON.parse(JSON.stringify(selectedAccount));
      if (updatedAccount?.wallets?.[0]?.autoTopupDetails) {
        updatedAccount.wallets[0].autoTopupDetails.status = newStatus;
      }
      dispatch({
        type: SELECTED_ACCOUNT,
        payload: {account: updatedAccount},
      });
      handleDispatch(
        SetToast(
          t(
            newStatus === 'INACTIVE'
              ? 'SchedPy.UpCpming.SuccessMsg1'
              : 'SchedPy.UpCpming.SuccessMsg2',
          ),
          'success',
        ),
      );
    } catch (e: any) {
      handleDispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsLoading(false);
    }
  }, [
    autoTopupDetails?.status,
    amount,
    handleDispatch,
    selectedAccount,
    refreshFamilyList,
  ]);

  // Navigate to edit auto-topup screen
  const handleEdit = useCallback(() => {
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.AUTO_TOPUP_EDIT);
  }, [navigation]);

  // Open confirmation sheet for canceling auto-topup
  const handleCancel = useCallback(() => {
    setIsCancelOpen(true);
  }, []);

  // Confirm and delete auto-topup
  const confirmCancel = useCallback(async () => {
    try {
      setIsLoading(true);
      setIsCancelOpen(false);

      const response = await deleteAutoTopup({id: autoTopupDetails?.id!});

      if (response?.withError) {
        throw response;
      }

      // Refresh Redux + context
      await refreshFamilyList();

      navigation.goBack();
    } catch (e: any) {
      handleDispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsLoading(false);
    }
  }, [autoTopupDetails, handleDispatch, navigation, refreshFamilyList]);

  const actionItems = useMemo(
    () => [
      {
        label: {
          key:
            selectedAccount?.wallets[0].autoTopupDetails?.status === 'ACTIVE'
              ? 'PauseScheduling.Button'
              : 'ResumeScheduling.Button',
        },
        iconName:
          selectedAccount?.wallets[0].autoTopupDetails?.status === 'ACTIVE'
            ? 'pause_revamp'
            : 'resume_revamp',
        onPress: handlePause,
      },
      {
        label: {key: 'general.edit'},
        iconName: 'edit_revamp',
        onPress: handleEdit,
      },
      {
        label: {key: 'general.cancel'},
        iconName: 'CloseSquareIII',
        onPress: handleCancel,
      },
    ],
    [autoTopupDetails?.status, handlePause, handleEdit, handleCancel]
  );

  return {
    daysUntilNextPayment,
    amount,
    mobileNumber,
    name,
    walletNumber,
    cardDetailsData,
    actionItems,
    isLoading,
    isCancelOpen,
    setIsCancelOpen,
    confirmCancel,
  };
};

export default useController;
