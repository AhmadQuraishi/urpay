import {useNavigation} from '@react-navigation/core';
import {useCallback, useMemo, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useAutoTopupMonthlyData} from 'src/container/family.wallet/Hooks/useAutoTopupMonthlyData';
import {
  updateAutoTopupStatus,
} from 'src/v2/features/familyWallet/api';
import {useFamilyMember} from 'src/v2/features/familyWallet/routes/context/familyMemberContext';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils/index';
import {t} from 'i18next';
import useRefreshFamilyList from 'src/v2/features/familyWallet/hooks/useRefreshFamilyList';

// keep in sync with scheduleAutoTopup/controller.ts and the production
// reference (FamilyWalletAutoTopup/mapping.js) — the backend's timeSlot enum
// is MORNING | AFTERNOON | NIGHT (slot 3's label reads "Evening" but the API
// value is NIGHT)
export const timeSlotMap: Record<string, string> = {
  1: 'MORNING',
  2: 'AFTERNOON',
  3: 'NIGHT',
};

export const reverseTimeSlotMap: Record<string, string> = {
  MORNING: '1',
  AFTERNOON: '2',
  NIGHT: '3',
};

export const frequencyValueMap: Record<string, string> = {
  DAILY: 'DAILY',
  WEEKLY: 'WEEKLY',
  MONTHLY: 'MONTHLY',
};

const useController = () => {
  const autoTopupMonthDays = useAutoTopupMonthlyData();
  const navigation = useNavigation<any>();
  const handleDispatch = useDispatch();
  const {refreshFamilyList} = useRefreshFamilyList();
  const {
    data: {selectedAccount},
  } = useFamilyMember();

  const wallet = selectedAccount?.wallets?.[0];
  const autoTopupDetails = wallet?.autoTopupDetails;

  const [isLoading, setIsLoading] = useState(false);

  // Dropdown / chip options
  const options = useMemo(
    () => ({
      time: Util.Constants.AUTO_TOPUP_TIME,
      week: Util.Constants.AUTO_TOPUP_WEEK_DAYS,
      months: autoTopupMonthDays,
    }),
    [autoTopupMonthDays]
  );

  const durationTypes = Util.Constants.AUTO_TOPUP_FREQUENCY;

  // Pre-fill values from the existing auto-topup config
  const initialValues = useMemo(() => {
    const freq = autoTopupDetails?.frequency ?? 'DAILY'; // DAILY | WEEKLY | MONTHLY
    const timeKey =
      reverseTimeSlotMap[autoTopupDetails?.timeSlot ?? 'MORNING'] ?? '1';
    const day = autoTopupDetails?.day;

    return {
      amount: autoTopupDetails?.amount?.value?.toString() ?? '',
      choiceBar: freq,
      TIME: timeKey,
      ...(freq === 'WEEKLY' && day != null ? {WEEK: day.toString()} : {}),
      ...(freq === 'MONTHLY' && day != null ? {MONTH: day.toString()} : {}),
    };
  }, [autoTopupDetails]);

  // Save edited auto-topup
  const onSubmit = useCallback(
    async (values: any) => {
      try {
        setIsLoading(true);

        const freq = values.choiceBar; // DAILY | WEEKLY | MONTHLY
        let durationValue =
          freq === 'WEEKLY'
            ? values.WEEK
            : freq === 'MONTHLY'
              ? values.MONTH
              : '';

        const response = await updateAutoTopupStatus({
          id: autoTopupDetails?.id,
          amount: parseFloat(values.amount),
          durationValue: durationValue ? parseInt(durationValue, 10) : 0,
          durationType: freq,
          timeSlot: timeSlotMap[values.TIME],
          status: 'ACTIVE',
        } as any);

        if ((response as any)?.withError) {
          throw response;
        }

        // Refresh Redux + context selectedAccount
        await refreshFamilyList();

        navigation.goBack();
        handleDispatch(SetToast(t('neoC&P.Pause.SuccessMsg3'), 'success'));
      } catch (e: any) {
        handleDispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setIsLoading(false);
      }
    },
    [autoTopupDetails, handleDispatch, refreshFamilyList]
  );

  return {
    options,
    durationTypes,
    initialValues,
    onSubmit,
    isLoading,
  };
};

export default useController;
