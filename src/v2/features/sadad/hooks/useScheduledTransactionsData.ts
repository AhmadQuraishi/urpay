import {useCallback, useMemo, useState} from 'react';

import {AVATAR_SIZES} from 'src/v2/components/atoms/avatar/constants';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {
  SadadScheduledConfigT,
  SadadScheduledDuePayments,
} from 'src/v2/features/sadad/api/types';
import SadadUtils from 'src/v2/features/sadad/util';

import {useTheme} from 'src/Theme/useTheme';
import {useFocusEffect} from '@react-navigation/native';
import API from 'src/api';
import moment from 'moment/moment';

export const useScheduledTransactionsData = (
  bill: SadadScheduledConfigT,
  limit = 3
) => {
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState<SadadScheduledDuePayments[]>([]);

  const {AppStylesV2} = useTheme();

  const {billingAccount, billNumber} = bill?.paymentDetails || {};

  const getScheduleConfig = useCallback(async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.SADADv2.GetScheduledDePayments({
        offset: 0,
        limit,
        scheduledPaymentId: billNumber || billingAccount,
      });
      if (response.withError) {
        throw response;
      }
      setList(response.body.duePayments || []);
    } catch (e: any) {
      console.error({GetScheduleConfigError: e, message: e?.message});
    } finally {
      setLoading(false);
    }
  }, [billNumber, billingAccount, limit]);

  useFocusEffect(
    useCallback(() => {
      getScheduleConfig();
    }, [getScheduleConfig])
  );

  const data = useMemo(() => {
    return list?.map((item) => {
      const {paidAmount, userDisplayedStatus, dueDate} = item || {};

      const {paymentDetails} = bill || {};
      const {billingAccount, billNumber, billerId, billNickname, billerName} =
        paymentDetails || {};
      return {
        id: billNumber || billingAccount,
        item: list,
        title: SadadUtils.GetBillName({
          alias: billNickname,
          billerNameAr: billerName,
          billerNameEn: billerName,
        }),
        subtitle: moment(dueDate, 'DD-MM-YYYY', true).format('DD/MM/YYYY'),
        amount: String(paidAmount || 0),
        ...SadadUtils.GetScheduleStatusText(userDisplayedStatus!, AppStylesV2),
        avatar: {
          size: AVATAR_SIZES.SMALL,
          imageName: SadadUtils.GetBillIcon(billerId),
          backgroundColor: 'transparent',
          borderWidth: 1.2,
          withBorder: true,
          badgeIconName: 'BadgeRed',
          badgeSize: 'small',
        },
      } as ICellViewProps;
    });
  }, [AppStylesV2, bill, list]);

  return {
    loading,
    data,
  };
};
