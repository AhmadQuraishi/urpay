import API from 'src/api';
import {
  ISectionListRequest,
  SectionListResponse,
} from 'src/v2/components/organisms/screenSectionList';
import {useCallback, useMemo, useRef, useState} from 'react';
import {useNavigation, useFocusEffect} from '@react-navigation/core';
import {Navigation} from '../../types';
import {SalaryHistoryChipType, SchedulePaymentStatusType} from '.';
import {Util} from 'urpay/utils/index';
import {useSelector} from 'react-redux';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {AppStylesV2} from 'src/AppV2.style';
import {MUSANED_PAYMENT_STATUS, SalaryHistoryType} from '../../constants';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import {dateFormatter, getDateDifferenceInDays} from 'src/util/dateUtil';
import {useTranslation} from 'react-i18next';

const isCredit = (type: 'CREDIT' | 'DEBIT') => type === 'CREDIT';

const useController = ({chip, index}) => {
  const {t} = useTranslation();
  const filterSheetRef = useRef<BottomSheetRef>(null);
  const navigation = useNavigation<any>();
  const useWallet = useSelector(getUserWallets)[0];
  const [selectedChip, setSelectedChip] = useState<SalaryHistoryChipType>(chip);
  const [statusFilters, setStatusFilters] = useState<string[]>([
    MUSANED_PAYMENT_STATUS.ACTIVE,
    MUSANED_PAYMENT_STATUS.COMPLETED,
    MUSANED_PAYMENT_STATUS.CANCELLED,
  ]);
  const [version, setVersion] = useState('0');

  // Refresh data when screen comes into focus (e.g., after canceling a payment)
  useFocusEffect(
    useCallback(() => {
      // Update version to trigger data refresh
      setVersion(new Date().getTime()?.toString());
    }, [])
  );

  const cancelStatusFilters = useCallback(() => {
    filterSheetRef.current?.close();
  }, [filterSheetRef]);

  const handleFilterSave = useCallback(
    (newStatuses: string[]) => {
      filterSheetRef.current?.close();
      setStatusFilters(newStatuses);
      setVersion(new Date().getTime()?.toString());
    },
    [filterSheetRef]
  );

  const handleChipPress = useCallback(
    (payload) => {
      setSelectedChip(payload);
      // Update version to force data refresh when chip changes
      setVersion(new Date().getTime()?.toString());
    },
    [setSelectedChip]
  );

  const groupingFunction = useCallback(
    (data: any[]) => {
      if (!data || data.length === 0) {
        return [];
      }
      try {
        if (selectedChip === SalaryHistoryType.TRANSACTIONS) {
          const today = new Date();
          const yesterday = new Date();
          yesterday.setDate(today.getDate() - 1);

          const grouped: Record<string, any[]> = {};

          data?.forEach((item) => {
            const rawDate = item?.transactionDateAndTime || item?.date;
            const dateKey = dateFormatter(rawDate);

            if (!grouped[dateKey]) {
              grouped[dateKey] = [];
            }

            grouped[dateKey].push(item);
          });

          return Object.entries(grouped)
            .sort(([a], [b]) => new Date(b).getTime() - new Date(a).getTime())
            ?.map(([rawDateKey, items]) => {
              let title: string;
              if (getDateDifferenceInDays(rawDateKey, today) === 0) {
                title = t('neopMusaned.TrType.Section1');
              } else if (
                getDateDifferenceInDays(rawDateKey, yesterday) === 0
              ) {
                title = t('neopMusaned.TrType.Section2');
              } else {
                title = rawDateKey;
              }
              return {
                title,
                data: items,
              };
            });
        } else {
          const grouped: Record<string, any[]> = {};
          grouped['coco'] = data;

          return [
            {
              title: '',
              data: data,
            },
          ];
        }
      } catch (e) {
        console.log('error in grouping date', e);
      }
      return [];
    },
    [selectedChip, t]
  );

  const fetchData = useCallback(
    async (
      request?: ISectionListRequest
    ): Promise<SectionListResponse<any>> => {
      let flatData: any[] = [];
      let response;
      let total = 0;
      if (selectedChip === SalaryHistoryType.TRANSACTIONS) {
        response = await API.API_Calls.Transfers.transactionHistory({
          walletNum: useWallet.id,
          offset: request?.pagination?.offset || 0,
          limit: request?.pagination?.limit || 20,
          transactionRequestType:
            Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER,
        });

        flatData = response.body?.transactions ?? [];
        total = response.body.transactionsCount;
      } else {
        response = await API.API_Calls.Musand.getPaymentsList({
          limit: request?.pagination?.limit || 20,
          offset: request?.pagination?.offset || 0,
          featurePaymentType: 'MUSANED',
        });

        const allData = response?.scheduledPayment;

        flatData = allData.filter((item) =>
          statusFilters.includes(item.status?.toUpperCase())
        );
        total = response?.body?.count;
      }
      return {
        data: flatData,
        pagination: {
          limit: request?.pagination?.limit || 20,
          offset: request?.pagination?.offset || 0,
          total: total,
        },
      };
    },
    [selectedChip, useWallet.id, statusFilters]
  );

  const fetchScheduledData = useCallback(
    async (request?: any) => {
      const needsCompleted = statusFilters.includes(MUSANED_PAYMENT_STATUS.COMPLETED);
      const otherStatuses = statusFilters.filter(
        (s) => s !== MUSANED_PAYMENT_STATUS.COMPLETED
      );
      const needsOthers = otherStatuses.length > 0;

      let combined: any[] = [];

      if (needsOthers) {
        const response = await API.API_Calls.Musand.getPaymentsList({
          limit: 150,
          offset: 0,
          featurePaymentType: 'MUSANED',
        });
        combined = (response?.scheduledPayment ?? []).filter((item: any) =>
          otherStatuses.includes(item.status?.toUpperCase())
        );
      }

      if (needsCompleted) {
        const response = await API.API_Calls.Musand.getCompletedPaymentsList();
        const completedItems = response?.scheduledPayment ?? [];
        const existingIds = new Set(combined.map((i: any) => i.id));
        combined = [
          ...combined,
          ...completedItems.filter((i: any) => !existingIds.has(i.id)),
        ];
      }

      return {
        data: combined,
        pagination: {
          limit: request?.pagination?.limit || 20,
          offset: request?.pagination?.offset || 0,
          total: combined.length,
        },
      };
    },
    [statusFilters]
  );

  const getAmountColor = useCallback(
    (type: 'CREDIT' | 'DEBIT') =>
      isCredit(type)
        ? AppStylesV2.content_positive
        : AppStylesV2.content_negative,
    [isCredit]
  );

  const getFormattedScheduledStatus = useCallback(
    (type: SchedulePaymentStatusType) => {
      switch (type) {
        case MUSANED_PAYMENT_STATUS.ACTIVE:
          return {key: 'Active.Status', color: AppStylesV2.content_accent};
        case MUSANED_PAYMENT_STATUS.COMPLETED:
          return {key: 'Completed.Status', color: AppStylesV2.content_positive};
        case MUSANED_PAYMENT_STATUS.CANCELLED:
          return {key: 'Canceled.Status', color: AppStylesV2.content_negative};
      }
    },
    []
  );

  const isSchedulePaymentEnabled = useMemo(
    () =>
      Util.Functions.IsItemEntitled(
        Util.Constants.ITEM_ENTITLEMENTS.MUSANED_SCHEDULE_PAYMENT,
      ).entitled,
    [],
  );

  return {
    fetchData,
    fetchScheduledData,
    groupingFunction,
    handleChipPress,
    selectedChip,
    navigation,
    getAmountColor,
    getFormattedScheduledStatus,
    filterSheetRef,
    statusFilters,
    cancelStatusFilters,
    handleFilterSave,
    version,
    isSchedulePaymentEnabled,
  };
};

export default useController;
