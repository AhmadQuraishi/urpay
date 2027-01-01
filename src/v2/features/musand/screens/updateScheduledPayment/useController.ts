import {
  FIELD_TYPES,
  VALIDATION_TYPES,
} from 'src/v2/components/organisms/formBuilder/constants';
import { useMemo, useState, useCallback } from 'react';

import API from 'src/api';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { useNavigation } from '@react-navigation/core';
import { Navigation } from 'src/v2/features/musand/types';
import { PrivateRoutes as PRV_Routes } from 'src/v2/routes/RoutesList';
import { SalaryHistoryType } from 'src/v2/features/musand/constants';
import { FormConfig } from 'src/v2/components/organisms/formBuilder/types';
import moment from 'moment';

const useController = ({ scheduledDetails }) => {
  const navigation = useNavigation<Navigation>();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const scheduledPaymentConfig: FormConfig = useMemo(
    () => ({
      id: 'employee-salary-form',
      layout: 'vertical',
      sections: [
        {
          name: 'full-section',
          order: 1,
          fields: [
            {
              name: 'totalAmount',
              type: FIELD_TYPES.TEXT,
              label: {key: 'neoMusaned.Transaction.Label4'},
              disabled: true,
            },
            {
              name: 'executionDay',
              type: FIELD_TYPES.DATE,
              label: {key: 'neoMusaned.FullType.Placeholder5'},
              format: 'DD',
              mode: 'NUMBER_PICKER',
              required: true,
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: {key: 'general.messages.1'},
                }
              ],
            },
            {
              name: 'date',
              type: FIELD_TYPES.DATE_RANGE,
              labels: [
                { key: 'neoMusaned.FullType.Placeholder3' },
                { key: 'neoMusaned.FullType.Placeholder2' },
              ],
              format: 'YYYY-MM',
              mode: 'MONTH_YEAR',
              layout: 'horizontal',
            },
            {
              name: 'numberOfMonths',
              type: FIELD_TYPES.NUMBER,
              label: {key: 'neoMusaned.FullType.Placeholder4'},
              validation: [
                { type: VALIDATION_TYPES.REQUIRED, message: {key: 'general.messages.1'}},
                { type: VALIDATION_TYPES.MIN, value: 1, message: {key: 'Musaned.MonthValidationMsg', interpolationMap: {min: 1, max: 24}} },
                { type: VALIDATION_TYPES.MAX, value: 24, message: {key: 'Musaned.MonthValidationMsg', interpolationMap: {min: 1, max: 24}} },
              ]
            },
          ],
        },
      ],
    }),
    [scheduledDetails?.amount]
  );

  const initialValues = useMemo(() => {
    const starting = moment(scheduledDetails?.startDate, 'DD-MM-YYYY').toISOString();
    const ending = moment(scheduledDetails?.endDate, 'DD-MM-YYYY').toISOString();

    return {
      totalAmount: (scheduledDetails?.amount * scheduledDetails?.totalPayments)?.toLocaleString(),
      executionDay: scheduledDetails?.monthDay.toLocaleString(),
      date: {
        startDate: new Date(starting),
        endDate: new Date(ending)
      },
      numberOfMonths: scheduledDetails?.totalPayments.toLocaleString()
    };
  }, [scheduledDetails?.amount, scheduledDetails?.totalPayments]);

  const onSubmit = useCallback(
    async (values: any) => {
      try {
        setLoading(true);
        const executionDay = values.executionDay;
        const startDate = moment(values.date.startDate).locale('en')
          .set('D', executionDay)
          .format('DD-MM-YYYY');
        const endDate = moment(values.date.endDate)
          .locale('en')
          .set('D', executionDay)
          .format('DD-MM-YYYY');

        await API.API_Calls.Musand.updateSchedulePayments({
          scheduledPaymentId: scheduledDetails?.id,
          amount: Number(scheduledDetails?.amount),
          endDate: endDate,
          monthDay: Number(executionDay),
          paymentTitle:scheduledDetails?.paymentTitle,
          paymentDetails:
           scheduledDetails?.paymentDetails,
          startDate: startDate,
        });

        // Navigate back to details screen - useFocusEffect will auto-refresh the data
        navigation.goBack();
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setLoading(false);
      }
    },
    [dispatch, scheduledDetails, navigation]
  );

  return {
    loading,
    navigation,
    initialValues,
    scheduledPaymentConfig,
    onSubmit,
  };
};

export default useController;
