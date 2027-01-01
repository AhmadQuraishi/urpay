import {t} from 'i18next';
import moment from 'moment';
import {useCallback, useMemo, useRef, useState} from 'react';
import {useDispatch} from 'react-redux';
import {
  FIELD_TYPES,
  VALIDATION_TYPES,
} from 'src/v2/components/organisms/formBuilder/constants';
import {FormConfig} from 'src/v2/components/organisms/formBuilder/types';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import { savePdf } from '../../utils/handleSave';
import {dateFormatter} from "src/util/dateUtil.ts";



const useController = () => {
  const [isHijri, setIsHijri] = useState(false);
  const modalRef = useRef<any>();
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [pdfLink, setPdfLink] = useState('');
  const [statementDates, setStatementDates] = useState<{
    startDate: string;
    endDate: string;
  } | null>(null);

  const config: FormConfig = useMemo(() => {
    return {
      id: 'comprehensive-form-demo',
      sections: [
        {
          name: 'dates',
          order: 1,
          fields: [
            {
              name: 'accountStatmentPeriod',
              labels: [{key: 'neopAccDets.AccountDate.Placeholder1'}, {key: 'neopAccDets.AccountDate.Placeholder2'}],
              type: FIELD_TYPES.DATE_RANGE,
              required: false,
              order: 1,
              isHijri: isHijri,
              validation: [
                {
                  type: VALIDATION_TYPES.MIN_DATE,
                  value: new Date('2024-01-01'),
                },
                {
                  type: VALIDATION_TYPES.MAX_DATE,
                  value: new Date(),
                },
              ],
            },
            {
              name: 'toggle',
              type: FIELD_TYPES.SWITCH,
              order: 2,
              options: [{label: t('SwitchToHijri.Toggle'), value: true}],
            },
          ],
        },
      ],
      layout: 'vertical',
    };
  }, [isHijri]);

  const onFieldChange = useCallback((name: string, value: any) => {
    if (name === 'toggle') {
      setIsHijri(value);
    }
  }, []);

  const generateAccountStatementRequest = useCallback(
    async ({startDate, endDate}) => {
      if (!startDate || !endDate) {
        dispatch(SetToast(t('general.InvalidDateRange'), 'warning'));
        return;
      }

      setLoading(true);

      try {
        const response =
          await API.API_Calls.AccountStatement.generateAccountStatementRequest({
            fromDate: dateFormatter(startDate, false, 'YYYY-MM-DD'),
            toDate:dateFormatter(endDate, false, 'YYYY-MM-DD'),
          });

        if (response.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        setStatementDates({startDate, endDate});
        setPdfLink(response.body.statementFile);
        modalRef?.current?.open();
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      } finally {
        setLoading(false);
      }
    },
    [dispatch, t]
  );

  const onSubmit = useCallback((values: any) => {
    generateAccountStatementRequest({...values.accountStatmentPeriod});
  }, []);

  const headerTitle = useMemo(() => {
    if (!statementDates) return '';

    const from = moment(statementDates.startDate)
      .locale('en')
      .format('YYYY-MM-DD');

    const to = moment(statementDates.endDate).locale('en').format('YYYY-MM-DD');

    return `URPAY_Bank_Statement_${from}--${to}.pdf`;
  }, [statementDates]);

  const onSave = useCallback(async () => {
    const saved = await savePdf(pdfLink, headerTitle);
    if (saved) {
      dispatch(SetToast(t('General.DownloadSuccess'), 'success'));
    }
  }, [pdfLink, headerTitle, dispatch]);

  return {
    config,
    modalRef,
    pdfLink,
    isLoading,
    onSave,
    onFieldChange,
    onSubmit,
  };
};

export default useController;
