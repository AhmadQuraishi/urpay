import {
  FIELD_TYPES,
  VALIDATION_TYPES,
} from 'src/v2/components/organisms/formBuilder/constants';
import {useMemo, useState, useCallback, useContext} from 'react';

import API from 'src/api';
import {SalaryChipType} from './index';
import {useDispatch, useSelector} from 'react-redux';
import {getUserConsumerId, getUserWallets} from 'urpay/redux/redux.selectors';
import {EmployeeSalaryFlowContext, ValuesType} from '../..';
import {Util} from 'urpay/utils/index';
import {formatDate} from 'src/v2/features/musand/utils/utils';
import moment from 'moment';
import {DateFormats, MUSANED_SALARY_TYPES} from 'src/v2/features/musand/constants';
import {SetToast} from 'urpay/redux/redux.actions';
import {parseAmount} from 'src/v2/features/musand/utils/utils';
import {IChoiceChipProps} from 'src/v2/components/organisms/choiceBar';
import { useNavigation } from '@react-navigation/core';
import { Navigation } from 'src/v2/features/musand/types';
import { PrivateRoutes as PRV_Routes } from 'src/v2/routes/RoutesList';
import { DEDUCTION_REASON, EmployeeType, OTHER_REASON, SalaryType } from 'src/v2/features/musand/constants';
import { FormConfig } from 'src/v2/components/organisms/formBuilder/types';

const useController = () => {
  const ctx = useContext(EmployeeSalaryFlowContext);
  const navigation = useNavigation<Navigation>();
  const userConsumerId = useSelector(getUserConsumerId);
  const userWallets = useSelector(getUserWallets);
  const dispatch = useDispatch();
  const salaryType = ctx?.transactionDetails?.salaryType?.toLowerCase();
  const [loading, setLoading] = useState(false);
  const [selectedChip, setSelectedChip] = useState<SalaryChipType>(salaryType ?? SalaryType.FULL);
  const [paymentAmount, setPaymentAmount] = useState<number>(
    ctx?.item?.payrollAmt ?? 0
  );

  // Mapping of salary types to corresponding chip index values, used when the user navigates from the transaction details screen for re-transfer.
  // The mapping associates each salary type with a specific index for display purposes, ensuring the correct chip is selected
  // based on the user's previous transaction type.
  const salaryTypeMap = {
    [SalaryType.FULL]: 0,     // Full salary
    [SalaryType.ADVANCED]: 1, // Advanced salary
    [SalaryType.DEDUCTED]: 2, // Deducted salary
    [SalaryType.OTHERS]: 3    // Other salary type
  };

  const initialIndex = useMemo(() => {
    return salaryTypeMap[ctx?.transactionDetails?.salaryType?.toLowerCase()] ?? 0;
  }, [ctx?.transactionDetails?.salaryType]);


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
                  message: {key: 'general.messages.62'},
                },
                {
                  type: VALIDATION_TYPES.MIN,
                  value: 1,
                  message: {key: 'sendMoney.messages.1'},
                },
              ],
            },
            {
              name: 'fullNotes',
              type: FIELD_TYPES.TEXTAREA,
              label: {key: 'neoMusaned.Confirm.Label4'},
            }
          ],
        },
      ],
    }),
    [ctx?.item?.payrollAmt]
  );

  const advancedConfig: FormConfig = useMemo(
    () => ({
      id: 'employee-salary-form',
      layout: 'vertical',
      sections: [
        {
          name: 'advanced-section',
          order: 2,
          fields: [
            {
              name: 'advancedSalaryAmount',
              type: FIELD_TYPES.NUMBER,
              label: {key: 'neoMusand.Deducted.Placeholder1'},
              disabled: ctx?.item?.payrollAmt === 0 ? false : true,
              required: true,
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: {key: 'general.messages.62'},
                },
                {
                  type: VALIDATION_TYPES.MIN,
                  value: 1,
                  message: {key: 'sendMoney.messages.1'},
                },
              ],
            },
            {
              name: 'advancedNumberOfMonths',
              type: FIELD_TYPES.NUMBER,
              label: {key: 'neoMusand.Advanced.Placeholder3'},
              required: true,
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: {key: 'general.messages.1'},
                },
              ],
            },
            {
              name: 'advancedSalaryAmountAfter',
              type: FIELD_TYPES.TEXT,
              label: {key: 'neoMusand.Deducted.Placeholder1'},
              disabled: true,
            },
            {
              name: 'advancedNotes',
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
              helpTextResolver: ({ values }) => {
                const baseAmount = parseAmount(
                  values?.deductedSalaryAmount ?? ctx?.item?.payrollAmt ?? 0
                );
                const afterAmount = parseAmount(
                  values?.deductedSalaryAmountAfter ?? 0
                );

                const difference = baseAmount - afterAmount;
                if (!Number.isFinite(difference)) {
                  return undefined;
                }

                const formattedDifference = Util.Functions.MoneyFormat(
                  Math.abs(difference)
                );

                if (!formattedDifference) {
                  return undefined;
                }
                
                if (difference >= 0) {
                  if(difference > (parseAmount(ctx?.item?.payrollAmt) / 2)){
                    return {key: 'Musaned.EnteryAm.ErrorMsg1', interpolationMap: {amount: parseAmount(ctx?.item?.payrollAmt) / 2}}
                  }
                  return {key: 'neoMusand.Deducted.Hint', interpolationMap: {amount: formattedDifference}}
                } 
                return {key: 'Musaned.EnteryAm.ErrorMsg2', interpolationMap: {amount: ctx?.item?.payrollAmt}};
              },
              required: true,
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: {key: 'general.messages.1'},
                },
                {
                  type: VALIDATION_TYPES.MAX,
                  value: parseAmount(ctx?.item?.payrollAmt),
                  
                  message: {key: 'Musaned.EnteryAm.ErrorMsg2', interpolationMap: {amount: ctx?.item?.payrollAmt}},
                },
                {
                  type: VALIDATION_TYPES.MIN,
                  value: parseAmount(ctx?.item?.payrollAmt) / 2,
                  message: {key: 'Musaned.EnteryAm.ErrorMsg1', interpolationMap: {amount: parseAmount(ctx?.item?.payrollAmt) / 2}} 
                },
              ],
            },
            {
              name: 'deductionReason',
              type: FIELD_TYPES.SELECT,
              label: {key: 'neoMusand.Deducted.Dropdown'},
              required: true,
              options: [
                {label: {key: 'neoMusand.Deducted.Option1'}, value: DEDUCTION_REASON.ADVANCE_SALARY},
                {label: {key:'neoMusand.Deducted.Option2'}, value: DEDUCTION_REASON.RENT_HOUSING},
                {label: {key:'neoMusand.Deducted.Option3'}, value: DEDUCTION_REASON.LOAN},
                {label: {key:'neoMusand.Deducted.Option4'}, value: DEDUCTION_REASON.OTHERS},
              ],
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: {key: 'general.messages.1'} 
                },
              ],
            },
            {
              name: 'deductionNotes',
              type: FIELD_TYPES.TEXTAREA,
              label: {key: 'neoMusaned.Confirm.Label4'},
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
                  message: {key: 'sendMoney.messages.1'}
                },
              ],
            },
            {
              name: 'otherReason',
              type: FIELD_TYPES.SELECT,
              label: {key: 'neoMusand.Other.Placeholder2'},
              required: true,
              options: [
                {label: {key: 'neoMusand.Other.Label'}, value: OTHER_REASON.OVERTIME},
                {label: {key: 'neoMusand.Other.Label2'}, value: OTHER_REASON.BONUS},
                {label: {key: 'neoMusand.Other.Label3'}, value: OTHER_REASON.GIFT},
                {label: {key: 'neoMusand.Other.Label4'}, value: OTHER_REASON.OTHER},
              ],
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: {key: 'general.messages.1'},
                },
              ],
            },
            {
              name: 'otherNotes',
              type: FIELD_TYPES.TEXTAREA,
              label: {key: 'neoMusaned.Confirm.Label4'},
            }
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
            salaryStartDate: formatDate(
              moment(),
              DateFormats.YYMMDDHHMMSS
            ),
            salaryType: MUSANED_SALARY_TYPES.FULL_SALARY,
            customSalaryAmount:
              ctx?.item?.payrollAmt === 0
                ? parseAmount(values.fullSalaryAmount)
                : undefined,
            description: values?.fullNotes,
          };

        case SalaryType.ADVANCED:
          return {
            ...base,
            payrollAmount: parseAmount(ctx?.item?.payrollAmt),
            customSalaryAmount: parseAmount(values.advancedSalaryAmountAfter),
            numberOfMonths: Number(values.advancedNumberOfMonths),
            salaryStartDate: new Date(),
            salaryEndDate: moment().add(Number(values.numberOfMonths) - 1, 'M'),
            salaryType: MUSANED_SALARY_TYPES.ADVANCED_SALARY,
            description: values?.advancedNotes,
          };

        case SalaryType.DEDUCTED:
          return {
            ...base,
            payrollAmount: ctx?.item?.payrollAmt,
            numberOfMonths: 1,
            salaryStartDate: formatDate(
              moment(),
              DateFormats.YYMMDDHHMMSS
            ),
            salaryType: MUSANED_SALARY_TYPES.DEDUCTED_SALARY,
            deductionReason: values?.deductionReason,
            description: values?.deductionNotes,
            amountAfterDeduction: Number(values?.deductedSalaryAmountAfter),
          };

        case SalaryType.OTHERS:
          return {
            ...base,
            salaryType: MUSANED_SALARY_TYPES.OTHER_SALARY,
            salaryStartDate: formatDate(
              moment(),
              DateFormats.YYMMDDHHMMSS
            ),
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
    const isFullSalary = salaryType === SalaryType.FULL;
    const isAdvanced = salaryType === SalaryType.ADVANCED;
    const isDeducted = salaryType === SalaryType.DEDUCTED;
    const isOther = salaryType === SalaryType.OTHERS;

    const getFormattedAmount = (amount) => Util.Functions.MoneyFormat(amount) ?? '';
    const getAmountPerMonth = () => {
      return isAdvanced && ctx?.transactionDetails?.numberOfMonths
        ? ctx?.transactionDetails?.transactionAmount / ctx?.transactionDetails?.numberOfMonths
        : ctx?.item?.payrollAmt;
    };

    return {
      fullSalaryAmount: (isFullSalary ? ctx?.transactionDetails?.transactionAmount : ctx?.item?.payrollAmt).toString(),
      advancedNumberOfMonths: (ctx?.transactionDetails?.numberOfMonths || '1').toLocaleString(),
      advancedSalaryAmount: getAmountPerMonth().toString(),
      advancedSalaryAmountAfter: isAdvanced ? getFormattedAmount(ctx?.transactionDetails?.transactionAmount) : getFormattedAmount(ctx?.item?.payrollAmt),
      advancedNotes: isAdvanced ? ctx?.transactionDetails?.description : undefined,
      deductedSalaryAmount: getFormattedAmount(ctx?.item?.payrollAmt),
      otherSalaryAmount: isOther ? getFormattedAmount(ctx?.transactionDetails?.transactionAmount) : undefined,
      otherReason: isOther ? ctx?.transactionDetails?.justification : undefined,
      otherNotes: isOther ? ctx?.transactionDetails?.description : undefined,
      deductedSalaryAmountAfter: isDeducted ? getFormattedAmount(ctx?.transactionDetails?.transactionAmount) : undefined,
      deductionReason: isDeducted ? ctx?.transactionDetails?.justification : undefined,
      deductionNotes: isDeducted ? ctx?.transactionDetails?.description : undefined
    };
  }, [
    ctx?.item?.payrollAmt,
    ctx?.transactionDetails?.salaryType,
    ctx?.transactionDetails?.transactionAmount,
    ctx?.transactionDetails?.numberOfMonths,
    ctx?.transactionDetails?.description,
    ctx?.transactionDetails?.justification
  ]);

  const chipsList: IChoiceChipProps<any>[] = useMemo(
    () => [
      {
        label: {key: 'Full.IconicButton'},
        payload: SalaryType.FULL,
      },
      {
        label: {key: 'Advanced.IconicButton'},
        payload: SalaryType.ADVANCED,
      },
      {
        label: {key: 'Deducted.IconicButton'},
        payload: SalaryType.DEDUCTED,
      },
      {
        label: {key: 'Other.IconicButton'},
        payload: SalaryType.OTHERS,
      },
    ],
    []
  );

  const handleChipPress = useCallback(
    (payload) => {
      setSelectedChip(payload);
    },
    [setSelectedChip]
  );

  const formConfig: FormConfig = useMemo(() => {
    if (selectedChip === SalaryType.FULL) return fullConfig;
    if (selectedChip === SalaryType.ADVANCED) return advancedConfig;
    if (selectedChip === SalaryType.DEDUCTED) return deductedConfig;
    if (selectedChip === SalaryType.OTHERS) return otherConfig;
    return fullConfig;
  }, [selectedChip, fullConfig, advancedConfig, deductedConfig, otherConfig]);

  const onSubmit = useCallback(
    async (values: any) => {
      const objToSend = createSalaryObject(values);

      try {
        setLoading(true);
        if (selectedChip === SalaryType.FULL) {
          setPaymentAmount(values.fullSalaryAmount);
          const response =
            await API.API_Calls.Musand.validateMusanedSalary(objToSend);
          if (response.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
          } else {
            ctx?.setValues({
              currentStep: 1,
              allInfo: objToSend,
              paySalaryDetails: response,
              canGoPrev: true,
            });
            ctx?.goToNext();
          }
        } else if (selectedChip === SalaryType.DEDUCTED) {
          setPaymentAmount(values.deductedSalaryAmountAfter);
          const response =
            await API.API_Calls.Musand.validateMusanedSalary(objToSend);

          if (response.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
          } else {
            ctx?.setValues({
              currentStep: 1,
              allInfo: {
                ...objToSend,
                deductionAmount:
                  parseAmount(ctx?.item?.payrollAmt) -
                  values.deductedSalaryAmountAfter,
              },
              paySalaryDetails: response,
              canGoPrev: true,
            });
            ctx?.goToNext();
          }
        } else if (selectedChip === SalaryType.ADVANCED) {
          setPaymentAmount(values.advancedSalaryAmountAfter);
          const response =
            await API.API_Calls.Musand.validateMusanedSalary(objToSend);

          if (response.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
          } else {
            ctx?.setValues({
              currentStep: 1,
              allInfo: objToSend,
              paySalaryDetails: response,
              canGoPrev: true,
            });
            ctx?.goToNext();
          }
        } else if (selectedChip === SalaryType.OTHERS) {
          setPaymentAmount(values.otherSalaryAmount);
          const response =
            await API.API_Calls.Musand.validateMusanedSalary(objToSend);

          if (response.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
          } else {
            ctx?.setValues({
              currentStep: 1,
              allInfo: {
                ...objToSend,
                numberOfMonths: 1,
                salaryStartDate: formatDate(
                  moment(),
                  DateFormats.YYMMDDHHMMSS
                ),
              },
              paySalaryDetails: response,
              canGoPrev: true,
            });
            ctx?.goToNext();
          }
        }
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setLoading(false);
      }
    },
    [dispatch, ctx, selectedChip, userConsumerId, userWallets]
  );

  const handleEditPress = useCallback(() =>
    navigation.navigate(PRV_Routes.MUSAND.ALL_EMPLOYEES, {
      chip: EmployeeType.URPAY,
      index: 0,
    }), [navigation]);

  return {
    ctx,
    initialIndex,
    navigation,
    paymentAmount,
    selectedChip,
    setSelectedChip,
    initialValues,
    fullConfig,
    advancedConfig,
    deductedConfig,
    otherConfig,
    formConfig,
    chipsList,
    handleChipPress,
    onSubmit,
    handleEditPress,
    loading
  };
};

export default useController;
