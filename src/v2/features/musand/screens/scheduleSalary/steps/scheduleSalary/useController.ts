import {
  FIELD_TYPES,
  VALIDATION_TYPES,
} from 'src/v2/components/organisms/formBuilder/constants';
import {useMemo, useState, useCallback, useContext, useRef} from 'react';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {SalaryChipType} from './index';
import {useDispatch, useSelector} from 'react-redux';
import {getUserConsumerId, getUserWallets} from 'urpay/redux/redux.selectors';
import {ScheduleSalaryFlowContext, ValuesType} from '../..';
import {Util} from 'urpay/utils/index';
import {formatDate} from 'src/v2/features/musand/utils/utils';
import moment from 'moment';
import {
  DateFormats,
  MUSANED_SALARY_TYPES,
} from 'src/v2/features/musand/constants';
import {parseAmount} from 'src/v2/features/musand/utils/utils';
import {IChoiceChipProps} from 'src/v2/components/organisms/choiceBar';
import {useNavigation} from '@react-navigation/core';
import {Navigation} from 'src/v2/features/musand/types';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {DEDUCTION_REASON, SalaryType} from 'src/v2/features/musand/constants';
import {FormConfig} from 'src/v2/components/organisms/formBuilder/types';
import {ConfirmSheetRef} from 'src/v2/components/templates/sheets/confirmSheet';
import {MUSANED_ERROR_CODES} from 'src/v2/features/musand/apis/errorCodes';

const useController = () => {
  const ctx = useContext(ScheduleSalaryFlowContext);
  const navigation = useNavigation<Navigation>();
  const errorSheetRef = useRef<ConfirmSheetRef>(null);
  const userConsumerId = useSelector(getUserConsumerId);
  const userWallets = useSelector(getUserWallets);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [selectedChip, setSelectedChip] = useState<SalaryChipType>(
    ctx?.index === 1 ? SalaryType.OTHERS : SalaryType.FULL
  );
  const [isSimilarPayment, setIsSimilarPayment] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState<number>(
    ctx?.item?.payrollAmt ?? 0
  );

  const {options} = Util.Functions.IsItemEntitled(
    Util.Constants.ITEM_ENTITLEMENTS.MUSAND
  );
  const isDeductedEntitled = options
    ? (options?.DEDUCTED?.enabled ?? false)
    : true;

  const fullConfig: FormConfig = useMemo(
    () => ({
      id: 'employee-salary-form',
      layout: 'vertical',
      sections: [
        {
          name: 'full-section',
          order: 1,
          fields: [
            {
              name: 'fullSalaryAmount',
              type: FIELD_TYPES.NUMBER,
              label: {key: 'neoMusand.Deducted.Placeholder1'},
              defaultValue: ctx?.item?.payrollAmt?.toLocaleString(),
              disabled: ctx?.item?.payrollAmt === 0 ? false : true,
              required: true,
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: {key: 'general.messages.1'},
                },
                {
                  type: VALIDATION_TYPES.MIN,
                  value: 1,
                  message: {key: 'sendMoney.messages.1'},
                },
              ],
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
                },
              ],
            },
            {
              name: 'date',
              type: FIELD_TYPES.DATE_RANGE,
              labels: [
                {key: 'neoMusaned.FullType.Placeholder3'},
                {key: 'neoMusaned.FullType.Placeholder2'},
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
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: {key: 'general.messages.1'},
                },
                {
                  type: VALIDATION_TYPES.MIN,
                  value: 2,
                  message: {
                    key: 'Musaned.MonthValidationMsg',
                    interpolationMap: {min: 2, max: 24},
                  },
                },
                {
                  type: VALIDATION_TYPES.MAX,
                  value: 24,
                  message: {
                    key: 'Musaned.MonthValidationMsg',
                    interpolationMap: {min: 2, max: 24},
                  },
                },
              ],
            },
            {
              name: 'fullNotes',
              type: FIELD_TYPES.TEXTAREA,
              label: {key: 'neoMusaned.Confirm.Label4'},
            },
          ],
        },
      ],
    }),
    [ctx?.item?.payrollAmt]
  );

  const deductedConfig: FormConfig = useMemo(
    () => ({
      id: 'employee-salary-form',
      layout: 'vertical',
      sections: [
        {
          name: 'deducted-section',
          order: 1,
          fields: [
            {
              name: 'deductedSalaryAmount',
              type: FIELD_TYPES.TEXT,
              label: {key: 'neoMusand.Deducted.Placeholder1'},
              disabled: true,
            },
            {
              name: 'deductedSalaryAmountAfter',
              type: FIELD_TYPES.NUMBER,
              label: {key: 'neoMusand.Deducted.Placeholder2'},
              helpText: {key: 'neopMusaned.ToPay.Hint'},
              required: true,
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: {key: 'general.messages.1'},
                },
                {
                  type: VALIDATION_TYPES.MAX,
                  value: parseAmount(ctx?.item?.payrollAmt),
                  message: {
                    key: 'Musaned.EnteryAm.ErrorMsg2',
                    interpolationMap: {amount: ctx?.item?.payrollAmt},
                  },
                },
                {
                  type: VALIDATION_TYPES.MIN,
                  value: parseAmount(ctx?.item?.payrollAmt) / 2,
                  message: {
                    key: 'Musaned.EnteryAm.ErrorMsg1',
                    interpolationMap: {
                      amount: parseAmount(ctx?.item?.payrollAmt) / 2,
                    },
                  },
                },
              ],
            },
            {
              name: 'deductionReason',
              type: FIELD_TYPES.SELECT,
              label: {key: 'neoMusand.Deducted.Dropdown'},
              required: true,
              options: [
                {
                  label: {key: 'neoMusand.Deducted.Option1'},
                  value: DEDUCTION_REASON.ADVANCE_SALARY,
                },
                {
                  label: {key: 'neoMusand.Deducted.Option2'},
                  value: DEDUCTION_REASON.RENT_HOUSING,
                },
                {
                  label: {key: 'neoMusand.Deducted.Option3'},
                  value: DEDUCTION_REASON.LOAN,
                },
                {
                  label: {key: 'neoMusand.Deducted.Option4'},
                  value: DEDUCTION_REASON.OTHERS,
                },
              ],
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: {key: 'general.messages.1'},
                },
              ],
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
                },
              ],
            },
            {
              name: 'date',
              type: FIELD_TYPES.DATE_RANGE,
              labels: [
                {key: 'neoMusaned.FullType.Placeholder3'},
                {key: 'neoMusaned.FullType.Placeholder2'},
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
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: {key: 'general.messages.1'},
                },
                {
                  type: VALIDATION_TYPES.MIN,
                  value: 2,
                  message: {
                    key: 'Musaned.MonthValidationMsg',
                    interpolationMap: {min: 2, max: 24},
                  },
                },
                {
                  type: VALIDATION_TYPES.MAX,
                  value: 24,
                  message: {
                    key: 'Musaned.MonthValidationMsg',
                    interpolationMap: {min: 2, max: 24},
                  },
                },
              ],
            },
          ],
        },
      ],
    }),
    [ctx?.item?.payrollAmt]
  );

  const otherConfig: FormConfig = useMemo(
    () => ({
      id: 'employee-salary-form',
      layout: 'vertical',
      sections: [
        {
          name: 'other-section',
          order: 1,
          fields: [
            {
              name: 'otherSalaryAmount',
              type: FIELD_TYPES.NUMBER,
              label: {key: 'neoMusand.Deducted.Placeholder1'},
              required: true,
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: {key: 'general.messages.1'},
                },
                {
                  type: VALIDATION_TYPES.MIN,
                  value: 1,
                  message: {key: 'sendMoney.messages.1'},
                },
              ],
            },
            {
              name: 'otherReason',
              type: FIELD_TYPES.SELECT,
              label: {key: 'neoMusand.Other.Placeholder2'},
              required: true,
              options: [
                {label: {key: 'neoMusand.Other.Label'}, value: 'overtime'},
                {label: {key: 'neoMusand.Other.Label2'}, value: 'bonus'},
                {label: {key: 'neoMusand.Other.Label3'}, value: 'gift'},
                {label: {key: 'neoMusand.Other.Label4'}, value: 'other'},
              ],
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: {key: 'general.messages.1'},
                },
              ],
            },
            {
              name: 'executionDay',
              type: FIELD_TYPES.DATE,
              mode: 'NUMBER_PICKER',
              format: 'DD',
              label: {key: 'neoMusaned.FullType.Placeholder5'},
              required: true,
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: {key: 'general.messages.1'},
                },
              ],
            },
            {
              name: 'date',
              type: FIELD_TYPES.DATE_RANGE,
              format: 'YYYY-MM',
              mode: 'MONTH_YEAR',
              labels: [
                {key: 'neoMusaned.FullType.Placeholder3'},
                {key: 'neoMusaned.FullType.Placeholder2'},
              ],
              layout: 'horizontal',
            },
            {
              name: 'numberOfMonths',
              type: FIELD_TYPES.NUMBER,
              label: {key: 'neoMusaned.FullType.Placeholder4'},
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: {key: 'general.messages.1'},
                },
                {
                  type: VALIDATION_TYPES.MIN,
                  value: 2,
                  message: {
                    key: 'Musaned.MonthValidationMsg',
                    interpolationMap: {min: 2, max: 24},
                  },
                },
                {
                  type: VALIDATION_TYPES.MAX,
                  value: 24,
                  message: {
                    key: 'Musaned.MonthValidationMsg',
                    interpolationMap: {min: 2, max: 24},
                  },
                },
              ],
            },
            {
              name: 'otherNotes',
              type: FIELD_TYPES.TEXTAREA,
              label: {key: 'neoMusaned.Confirm.Label4'},
            },
          ],
        },
      ],
    }),
    []
  );

  const createSalaryObject = useCallback(
    (values: ValuesType) => {
      const base = {
        employerConsumerId: userConsumerId,
        sourceWalletNumber: userWallets[0].id,
        laborerPoi: {
          poiNumber: ctx?.item?.laborID,
          poiType: Util.Functions.GetIDType(ctx?.item?.laborID),
        },
        laborBorder: `${ctx?.item?.laborBorder}`,
      };

      switch (selectedChip) {
        case SalaryType.FULL:
          return {
            ...base,
            payrollAmount: parseAmount(values.fullSalaryAmount),
            numberOfMonths: 1,
            salaryStartDate: formatDate(moment(), DateFormats.YYMMDDHHMMSS),
            salaryType: MUSANED_SALARY_TYPES.FULL_SALARY,
            customSalaryAmount:
              ctx?.item?.payrollAmt === 0
                ? parseAmount(values.fullSalaryAmount)
                : undefined,
            description: values?.fullNotes,
          };

        case SalaryType.DEDUCTED:
          return {
            ...base,
            payrollAmount: parseAmount(ctx?.item?.payrollAmt),
            numberOfMonths: 1,
            salaryStartDate: formatDate(moment(), DateFormats.YYMMDDHHMMSS),
            salaryType: MUSANED_SALARY_TYPES.DEDUCTED_SALARY,
            deductionReason: values?.deductionReason,
            amountAfterDeduction: parseAmount(
              values?.deductedSalaryAmountAfter
            ),
          };

        case SalaryType.OTHERS:
          return {
            ...base,
            salaryType: MUSANED_SALARY_TYPES.OTHER_SALARY,
            salaryStartDate: formatDate(moment(), DateFormats.YYMMDDHHMMSS),
            customSalaryAmount: values?.otherSalaryAmount
              ? parseInt(values?.otherSalaryAmount, 10)
              : undefined,
            payrollAmount: ctx?.item?.payrollAmt,
            justification: values?.otherReason,
            description: values?.otherNotes,
          };

        default:
          undefined;
      }
    },
    [userConsumerId, userWallets, ctx?.item, selectedChip]
  );

  const initialValues = useMemo(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    let executionDay;
    let startDate;

    if (
      tomorrow.getDate() === 1 ||
      tomorrow.getDate() === 29 ||
      tomorrow.getDate() === 30 ||
      tomorrow.getDate() === 31
    ) {
      executionDay = '1';
      startDate = new Date(today.getFullYear(), today.getMonth() + 1, 1);
    } else {
      executionDay = tomorrow.getDate().toString();
      startDate = new Date();
    }

    return {
      fullSalaryAmount:
        (ctx?.item?.amount ?? ctx?.item?.payrollAmt).toString() ?? '',
      fullNotes: ctx?.item?.description,
      deductedSalaryAmount:
        Util.Functions.MoneyFormat(ctx?.item?.payrollAmt) ?? '',
      deductedSalaryAmountAfter: '',
      deductionReason: '',
      otherSalaryAmount: '',
      otherReason: ctx?.item?.justification ?? '',
      otherNotes: ctx?.item?.description,
      executionDay: executionDay,
      date: {
        startDate: startDate,
      },
    };
  }, [ctx?.item?.payrollAmt]);

  const chipsList: IChoiceChipProps<any>[] = useMemo(
    () => [
      {
        label: {key: 'Full.IconicButton'},
        payload: SalaryType.FULL,
      },
      ...(ctx?.item?.payrollAmt > 0 && isDeductedEntitled
        ? [
            {
              label: {key: 'Deducted.IconicButton'},
              payload: SalaryType.DEDUCTED,
            },
          ]
        : []),
      {
        label: {key: 'Other.IconicButton'},
        payload: SalaryType.OTHERS,
      },
    ],
    [ctx?.item?.payrollAmt, isDeductedEntitled]
  );

  const initialIndex = useMemo(() => {
    const target = ctx?.index === 1 ? SalaryType.OTHERS : SalaryType.FULL;
    return chipsList.findIndex((c) => c.payload === target) ?? 0;
  }, [chipsList, ctx?.index]);

  const handleChipPress = useCallback(
    (payload) => {
      setSelectedChip(payload);
    },
    [setSelectedChip]
  );

  const formConfig: FormConfig = useMemo(() => {
    if (selectedChip === SalaryType.FULL) return fullConfig;
    if (selectedChip === SalaryType.DEDUCTED) return deductedConfig;
    if (selectedChip === SalaryType.OTHERS) return otherConfig;
    return fullConfig;
  }, [selectedChip, fullConfig, deductedConfig, otherConfig]);

  const onSubmit = useCallback(
    async (values: any) => {
      const objToSend: any = createSalaryObject(values);

      try {
        setLoading(true);

        if (selectedChip === SalaryType.FULL) {
          setPaymentAmount(values.fullSalaryAmount);
          const executionDate = values?.executionDay;
          const startDate = moment(values?.date?.startDate).set(
            'D',
            executionDate
          );
          const endDate = moment(values?.date?.endDate).set('D', executionDate);

          const scheduledObjToSend = {
            ...objToSend,
            laborName: ctx?.item?.laborName,
            salaryStartDate: formatDate(startDate, DateFormats.YYMMDDHHMMSS),
          };

          const response = await API.API_Calls.Musand.validateSchedulePayment({
            paymentFrequency: 'MONTHLY',
            amount: Number(objToSend?.payrollAmount),
            startDate: formatDate(startDate, DateFormats.DDMMYYYY),
            endDate: formatDate(endDate, DateFormats.DDMMYYYY),
            monthDay: Number(values.executionDay),
            musanedSalaryType: MUSANED_SALARY_TYPES.FULL_SALARY,
            featurePaymentType: 'MUSANED',
            paymentTitle: 'Musaned Scheduled Payment',
            topicName: 'MUSANED_SALARY_PAYMENT_PROCESSOR',
            transactionRequestType: 'WORKER_SALARY_TRANSFER',
            paymentDetails: scheduledObjToSend,
          });
          ctx?.setValues({
            currentStep: 1,
            isScheduled: true,
            allInfo: {
              ...scheduledObjToSend,
              totalMonths: values?.numberOfMonths,
              executionDate: values?.executionDay,
            },
            paySalaryDetails: response,
            validateToken: response.signature,
          });
          ctx?.goToNext();
        } else if (selectedChip === SalaryType.DEDUCTED) {
          setPaymentAmount(values.deductedSalaryAmountAfter);
          const executionDate = values?.executionDay;
          const startDate = moment(values?.date?.startDate).set(
            'D',
            executionDate
          );
          const endDate = moment(values?.date?.endDate).set('D', executionDate);

          const scheduledObjToSend = {
            ...objToSend,
            laborName: ctx?.item?.laborName,
            salaryStartDate: formatDate(startDate, DateFormats.YYMMDDHHMMSS),
          };

          const response = await API.API_Calls.Musand.validateSchedulePayment({
            paymentFrequency: 'MONTHLY',
            amount: parseAmount(objToSend?.amountAfterDeduction),
            startDate: formatDate(startDate, DateFormats.DDMMYYYY),
            endDate: formatDate(endDate, DateFormats.DDMMYYYY),
            monthDay: Number(values.executionDay),
            musanedSalaryType: MUSANED_SALARY_TYPES.DEDUCTED_SALARY,
            featurePaymentType: 'MUSANED',
            paymentTitle: 'Musaned Scheduled Payment',
            topicName: 'MUSANED_SALARY_PAYMENT_PROCESSOR',
            transactionRequestType: 'WORKER_SALARY_TRANSFER',
            paymentDetails: scheduledObjToSend,
          });
          ctx?.setValues({
            currentStep: 1,
            isScheduled: true,
            allInfo: {
              ...scheduledObjToSend,
              totalMonths: values?.numberOfMonths,
              executionDate: values?.executionDay,
            },
            paySalaryDetails: response,
            validateToken: response.signature,
          });
          ctx?.goToNext();
        } else if (selectedChip === SalaryType.OTHERS) {
          setPaymentAmount(values.otherSalaryAmount);
          const executionDate = values?.executionDay;
          const startDate = moment(values?.date?.startDate).set(
            'D',
            executionDate
          );
          const endDate = moment(values?.date?.endDate).set('D', executionDate);

          const scheduledObjToSend = {
            ...objToSend,
            laborName: ctx?.item?.laborName,
            salaryStartDate: formatDate(startDate, DateFormats.YYMMDDHHMMSS),
          };

          const response = await API.API_Calls.Musand.validateSchedulePayment({
            paymentFrequency: 'MONTHLY',
            amount: Number(objToSend?.customSalaryAmount),
            startDate: formatDate(startDate, DateFormats.DDMMYYYY),
            endDate: formatDate(endDate, DateFormats.DDMMYYYY),
            monthDay: Number(values.executionDay),
            musanedSalaryType: MUSANED_SALARY_TYPES.OTHER_SALARY,
            featurePaymentType: 'MUSANED',
            paymentTitle: 'Musaned Scheduled Payment',
            topicName: 'MUSANED_SALARY_PAYMENT_PROCESSOR',
            transactionRequestType: 'WORKER_SALARY_TRANSFER',
            paymentDetails: scheduledObjToSend,
          });
          ctx?.setValues({
            currentStep: 1,
            isScheduled: true,
            allInfo: {
              ...scheduledObjToSend,
              numberOfMonths: 1,
              salaryStartDate: formatDate(startDate, DateFormats.YYMMDDHHMMSS),
              totalMonths: values?.numberOfMonths,
              executionDate: values?.executionDay,
            },
            paySalaryDetails: response,
            validateToken: response.signature,
          });
          ctx?.goToNext();
        }
      } catch (e: any) {
        if (e.errorCode === MUSANED_ERROR_CODES.SIMILAR_PAYMENT) {
          setIsSimilarPayment(true);
          errorSheetRef?.current?.open();
        } else if (e.errorCode === MUSANED_ERROR_CODES.INSUFFICIENT_BALANCE) {
          setIsSimilarPayment(false);
          errorSheetRef?.current?.open();
        } else {
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
      } finally {
        setLoading(false);
      }
    },
    [dispatch, ctx, selectedChip, userConsumerId, userWallets]
  );

  const handleEditPress = useCallback(
    () => navigation.navigate(PRV_Routes.MUSAND.SCHEDULE_EMPLOYEES_LIST),
    [navigation]
  );

  const onCancelPress = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return {
    ctx,
    navigation,
    errorSheetRef,
    paymentAmount,
    selectedChip,
    setSelectedChip,
    initialValues,
    fullConfig,
    deductedConfig,
    otherConfig,
    formConfig,
    chipsList,
    handleChipPress,
    onSubmit,
    handleEditPress,
    isSimilarPayment,
    onCancelPress,
    initialIndex,
    loading,
  };
};

export default useController;
