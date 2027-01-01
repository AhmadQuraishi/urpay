import {useCallback, useEffect, useMemo, useState} from 'react';
import SadadUtils, {MergedBillT} from '../../../util';
import {useNavigation} from '@react-navigation/core';
import {SadadNavigationProp} from 'src/v2/features/sadad/routes/types';
import API from 'src/api';
import {
  SadadScheduledConfigT,
  ScheduleBillStatus,
} from 'src/v2/features/sadad/api/types';
import languageUtil from 'src/util/languageUtil';
import {AVATAR_SIZES} from 'src/v2/components/atoms/avatar/constants';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';
import moment from 'moment';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {useFocusEffect} from '@react-navigation/native';

type IBill = {count: number; list: SadadScheduledConfigT[]};

export const useScheduleDashboardController = () => {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [search, setSearch] = useState('');
  const [activeBills, setActiveBills] = useState<IBill>({count: 0, list: []});
  const [inactiveBills, setInActiveBills] = useState<IBill>({
    count: 0,
    list: [],
  });

  const navigation = useNavigation<SadadNavigationProp>();

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      Promise.allSettled([
        getScheduleConfig(['ACTIVE']),
        getScheduleConfig(['PAUSED', 'COMPLETED', 'CANCELLED']),
      ]).then(() => {
        setLoading(false);
      });
    }, [])
  );

  const tabs = useMemo(() => {
    return [
      {
        label: {key: 'Active.Status'},
        count: activeBills?.count || 0,
        payload: {index: 0},
      },
      {
        label: {key: 'Inactive.Status'},
        count: inactiveBills?.count || 0,
        payload: {index: 1},
      },
    ];
  }, [activeBills?.count, inactiveBills?.count]);

  const onSetTab = useCallback(({index}: {index: number}) => {
    setActiveTab(index);
  }, []);

  const onScheduleBill = useCallback(() => {
    navigation.navigate(PrivateRoutes.SADAD.SCHEDULE.BILLS);
  }, [navigation]);

  const getScheduleConfig = async (status: ScheduleBillStatus[]) => {
    try {
      const {list, count} = await SadadUtils.GetScheduleConfig({status});
      if (status?.includes('ACTIVE')) {
        setActiveBills({count, list});
      } else {
        setInActiveBills({count, list});
      }
    } catch (e: any) {
      console.error({GetScheduleConfigError: e, message: e?.message});
    }
  };

  const bills = useMemo(() => {
    return (activeTab === 0 ? activeBills?.list : inactiveBills?.list) || [];
  }, [activeBills, activeTab, inactiveBills]);

  const {AppStylesV2} = useTheme();

  const data = useMemo(() => {
    return languageUtil
      .SearchItems(
        bills,
        search!,
        {},
        [
          'paymentDetails.billerName',
          'paymentDetails.billNumber',
          'paymentDetails.billingAccount',
          'paymentDetails.billNickname',
        ],
        false
      )
      .map((bill) => {
        const {id, amount, paymentDetails, status, nextProcessingDate} =
          bill || {};

        const {billingAccount, billNickname, billNumber, billerId} =
          paymentDetails || {};
        let [subtitle, subtitleColor]: [LabelTranslationType, string] = [
          {key: ''},
          '',
        ];
        if (status === 'CANCELLED') {
          [subtitle, subtitleColor] = [
            {key: 'Cancelled.Status'},
            AppStylesV2.background_negative,
          ];
        } else if (status === 'COMPLETED') {
          [subtitle, subtitleColor] = [
            {key: 'Completed.Status'},
            AppStylesV2.background_positive,
          ];
        } else if (status === 'PAUSED') {
          [subtitle, subtitleColor] = [
            {key: 'Paused.Status'},
            AppStylesV2.background_negative,
          ];
        } else if (status === 'ACTIVE') {
          const left = moment(nextProcessingDate, 'DD-MM-YYYY')
            .startOf('day')
            .diff(moment().startOf('day'), 'days');
          [subtitle, subtitleColor] = [
            {
              key: 'SchedPy.UpCpming.Label6',
              interpolationMap: {value: left},
            },
            AppStylesV2.content_action,
          ];
        }

        return {
          id,
          item: bill,
          title: SadadUtils.GetBillName({alias: billNickname}),
          subtitle: billNumber || billingAccount,
          amount: String(amount),
          status: subtitle,
          statusColor: subtitleColor,
          avatar: {
            size: AVATAR_SIZES.SMALL,
            imageName: SadadUtils.GetBillIcon(billerId),
            backgroundColor: 'transparent',
            borderWidth: 1.2,
            withBorder: true,
          },
        } as ICellViewProps;
      });
  }, [bills, search, AppStylesV2]);

  const onPressBill = useCallback(
    async (_, item) => {
      setLoading(true);
      const bill = await SadadUtils.FindBillFromList(item.paymentDetails);
      setLoading(false);
      navigation.navigate(PrivateRoutes.SADAD.SCHEDULE.DETAILS, {
        bill: bill as MergedBillT,
      });
    },
    [navigation]
  );

  return {
    data,
    loading,
    tabs,
    onSetTab,
    setSearch,
    onScheduleBill,
    onPressBill,
  };
};
