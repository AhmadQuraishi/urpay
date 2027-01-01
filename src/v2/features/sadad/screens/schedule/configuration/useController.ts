import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';
import * as Yup from 'yup';

import API from 'src/api';
import SadadUtils, {MergedBillT} from 'src/v2/features/sadad/util';
import {useLimitConsumption} from 'src/hooks/useLimitConsumption';
import {SetIsTabsShowing, SetToast} from 'src/redux/redux.actions';
import {getUserWallets} from 'src/redux/redux.selectors';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import moment from 'moment';
import {useSadadBillsData} from 'src/v2/features/sadad/hooks/useSadadBillsData';
import {
  FrequencyT,
  SCHEDULE_FR,
  ScheduleFieldsT,
  scheduleValidationSchema,
} from 'src/v2/features/sadad/components/scheduleFields';
import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';
import {FormikProps} from 'formik';
import {parseDateWithFormat} from 'src/util/dateUtil';

export type ValuesT = ScheduleFieldsT & {
  maximumAmount?: string;
  allowPartialPayment?: boolean;
};

export const useScheduleConfigController = () => {
  const [loading, setLoading] = useState(true);
  const [billDetails, setBillDetails] = useState<MergedBillT | void>();

  const formRef = useRef<FormikProps<ValuesT>>(null);

  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation<SadadNavigationProp>();
  const route =
    useRoute<RouteProp<SadadBillsStackParamList, 'SadadBillScheduleConfig'>>();

  const userWallets = useSelector(getUserWallets);

  const {limit, getConsumption} = useLimitConsumption();

  const bill = billDetails || route.params?.bill;
  const {config} = route.params || {};

  const isEditing = !!config?.id;

  const billItem = useSadadBillsData([bill])[0];

  const {exactPaymentRequired, minPaymentAmount, maxPaymentAmount, billAmount} =
    bill;
  const minAmount = Number(minPaymentAmount) || 1;
  const totalDailyLimitOutgoing =
    limit?.totalDailyOutgoingConsumption +
    limit?.totalDailyOutgoingRemainingLimit;
  const maxAmount = Number(maxPaymentAmount) || Number(totalDailyLimitOutgoing);

  const configValues = useMemo(() => {
    return {
      frequency: config?.paymentFrequency,
      maximumAmount: config?.amount ?? '0',
      allowPartialPayment: config?.isPartialPaymentAllowed ?? false,
      executionDay: config?.monthDay ? String(config.monthDay) : '',
      startDate: config?.startDate
        ? parseDateWithFormat(config?.startDate, 'DD-MM-YYYY')
        : '',
      endDate: config?.endDate
        ? parseDateWithFormat(config?.endDate, 'DD-MM-YYYY')
        : '',
      executionDate: config?.executionDate
        ? parseDateWithFormat(config?.executionDate, 'DD-MM-YYYY')
        : '',
    };
  }, [config]);

  const defaultValues = useMemo(() => {
    const maximumAmount =
      parseFloat(billAmount as string) > 0 ? String(billAmount) : '0';

    return {
      frequency: SCHEDULE_FR.ONCE,
      maximumAmount,
      allowPartialPayment: false,
      executionDay: '',
      startDate: '',
      endDate: '',
      executionDate: '',
    };
  }, [billAmount]);

  const initialValues = isEditing ? configValues : defaultValues;

  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    getConsumption(userWallets?.[0]?.id, 'OUTGOING');
    getBillDetails();
  }, []);

  const frequencies = useMemo(
    () => [SCHEDULE_FR.ONCE, SCHEDULE_FR.MONTHLY] as FrequencyT[],
    []
  );

  const validationSchema = useMemo(
    () =>
      Yup.object()
        .shape({
          maximumAmount: Yup.string()
            .required(t('validation.amountRequired'))
            .test(
              'is-valid',
              t('validation.amountGreaterThanZero'),
              (value) => {
                const num = parseFloat(value ?? '');
                return !isNaN(num) && num >= minAmount && num <= maxAmount;
              }
            ),

          allowPartialPayment: Yup.boolean(),
        })
        .concat(scheduleValidationSchema),
    [maxAmount, minAmount, t]
  );

  const getBillDetails = async () => {
    try {
      setLoading(true);
      const data = await SadadUtils.GetBillDetails(bill);
      setBillDetails(data);
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  const onEnterAmount = useCallback(() => {
    navigation.navigate(PrivateRoutes.SADAD.SCHEDULE.AMOUNT, {
      bill,
      initialValue: formRef.current?.values?.maximumAmount || '0',
      callback: async (amount: number) => {
        await formRef.current?.setFieldValue('maximumAmount', String(amount));
      },
    });
  }, [bill, navigation]);

  const onSubmit = useCallback(
    async (values: ValuesT) => {
      const {maximumAmount, allowPartialPayment, ...frequencyInfo} = values;

      if (frequencyInfo.frequency === SCHEDULE_FR.MONTHLY) {
        const formattedDate = moment(frequencyInfo.startDate)
          .locale('en')
          .day(frequencyInfo.executionDay!);
        if (moment(formattedDate).isSameOrBefore()) {
          dispatch(SetToast(API.getErrorMessage('E135028'), 'danger'));
          return;
        }
      }

      navigation.navigate(PrivateRoutes.SADAD.SCHEDULE.CONFIRMATION, {
        allowPartialPayment,
        maximumAmount: Number(maximumAmount),
        frequencyInfo,
        bill,
        paymentId: config?.id,
      });
    },
    [bill, dispatch, navigation, config]
  );

  return {
    isEditing,
    bill,
    billItem,
    exactPaymentRequired,
    loading,
    frequencies,
    initialValues,
    formRef,
    validationSchema,
    onSubmit,
    onEnterAmount,
  };
};
