import {useMemo, useCallback, useRef} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  getUserConsumerFirstName,
  getUserConsumerName,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {useNavigation, StackActions} from '@react-navigation/native';
import {PrivateRoutes, ModalRoutes} from 'src/v2/routes/RoutesList';
import {HELP_CENTER_ROUTES} from 'src/v2/features/helpCenter/routes/constants';
import {TICKET_CLASSIFICATION_CODES} from 'src/v2/features/helpCenter/util/constants';


import moment from 'moment';
import i18n from 'i18next';
import languageUtil from 'src/util/languageUtil';
import {
  MappedTransactionDetails,
  TransactionType,
} from 'src/v2/features/transactions/apis';
import {
  GetTxnType,
  H2HExternalStateMapping,
  WUMapping,
} from 'urpay/utils/FUNC/TransactionType';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {getMoneyTransferWalletName} from 'urpay/utils/FUNC/trasactionUtils';

interface UseTransactionActionsControllerProps {
  mappedData: MappedTransactionDetails | null;
  helpAndSupportFlag: boolean;
  onRefresh?: () => void;
  cardDetails?: any;
  walletId?: string;
  isEnriched: boolean;
  surveyType?: string;
  musandSalaryDetails?: any;
}

interface IActionItem {
  type: 'primary_default' | 'secondary_default' | 'negative_state';
  label?: LabelTranslationType;
  iconName?: string;
  disabled?: boolean;
  onPress?: () => void | Promise<void>;
}

export const useTransactionActionsController = ({
  mappedData,
  helpAndSupportFlag,
  onRefresh,
  cardDetails,
  walletId,
  isEnriched,
  surveyType,
  musandSalaryDetails,
}: UseTransactionActionsControllerProps) => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const consumerFirstName = useSelector(getUserConsumerFirstName);
  const consumerFullName = useSelector(getUserConsumerName);
  const userWallets = useSelector(getUserWallets);

  // Refs for modals
  const addExpenseRef = useRef<any>(null);
  const cancelTransFastRef = useRef<any>(null);
  const cancelRefH2H = useRef<any>(null);
  const amendRefH2H = useRef<any>(null);
  const cancelRefWU = useRef<any>(null);
  const shareInternationalRef = useRef<any>(null);
  const qattaRef = useRef<any>(null);
  const cancelModalRef = useRef<any>(null);

  const data = mappedData;
  const data2 = mappedData?.transaction;

  const share = useCallback(() => {
    if (!data?.sharedMessage) {
      return;
    }
    const newmsg = data?.sharedMessage(consumerFirstName, consumerFullName);
    Util.Functions.Share(newmsg);
  }, [data, consumerFirstName, consumerFullName]);

  const shareInternationalTransfer = useCallback(() => {
    shareInternationalRef?.current?.open?.();
  }, []);

  const dispute = useCallback(() => {
    if (!data || !data2) {
      return;
    }

    navigation.navigate(PrivateRoutes.DASHBOARD.DISPUTE_TRANSACTION, {
      transactionReferenceId: data.id,
      tLogID: data2.externalTransactionId,
      amountNotEdited: data2.originalAmount?.value,
      currency: data2.amount?.currency,
      currencyCode: data2.originalAmount?.currency,
      accountNumber: walletId ?? userWallets[0]?.id,
      transactionRequestType: data2.transactionRequestType,
      cardDetails: cardDetails,
      vpan: data2.vpan,
      refresh: onRefresh,
    });
  }, [data, data2, navigation, walletId, userWallets, cardDetails, onRefresh]);

  const splitExpense = useCallback(() => {
    qattaRef.current?.open();
  }, []);

  const handleQattaNavigation = useCallback(
    (value: 'INDIVIDUAL' | 'GROUP', onSuccess?: () => void) => {
      if (!data) {
        return;
      }
      if (onSuccess) {
        const unsubscribe = navigation.addListener('focus', () => {
          onSuccess();
          unsubscribe();
        });
      }
      if (value === 'INDIVIDUAL') {
        qattaRef.current?.close();
        navigation.navigate(PrivateRoutes.QATTA, {
          screen: 'CreateIconSelection',
          params: {
            qattaType: 'single',
            transactionId: data.id,
            amount: data.invoiceData?.total,
          },
        });
      } else {
        qattaRef.current?.close();
        navigation.navigate(PrivateRoutes.TRANSACTIONS.QATTA_GROUPS, {
          transactionId: data.id,
          amount: data.invoiceData?.total,
        });
      }
    },
    [data, navigation]
  );

  const cancelTransaction = useCallback(() => {
    if (!data || !data2) {
      return;
    }

    if (
      data2.transactionRequestType ===
        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM ||
      data2.transactionRequestType ===
        Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH
    ) {
      navigation.navigate(PrivateRoutes.DASHBOARD.MONEYGRAM_CANCEL, {
        id: data2.consumerTransactionInfo?.transactionReferenceId,
        transactionRequestType: data2.transactionRequestType,
        externalTransactionReferenceId:
          data2.consumerTransactionInfo?.externalTransactionId,
        onSuccess: () => {
          if (onRefresh) {
            onRefresh();
          }
        },
      });
    } else {
      navigation.navigate(PrivateRoutes.REMITTANCE.CANCEL_TRANSFAST, {
        transactionDetails: data2,
        onSuccess: () => {
          if (onRefresh) {
            onRefresh();
          }
        },
      });
    }
  }, [data, data2, navigation, onRefresh]);

  const openTransFastCancelModal = useCallback(() => {
    cancelTransFastRef.current?.open();
  }, []);

  const openCancelModalH2H = useCallback((isCancelled: boolean) => {
    cancelRefH2H.current?.open(isCancelled);
  }, []);

  const openAmendModalH2H = useCallback(() => {
    if (!data || !data2) {
      return;
    }

    // Navigate to v2 H2H Amend screen
    navigation.navigate(PrivateRoutes.DASHBOARD.H2H_AMEND, {
      id: data2.consumerTransactionInfo?.transactionReferenceId,
      beneficiaryName: data2.beneficiaryDetails?.beneficiary?.accountHolderName,
      transactionCreateDate:
        data2.consumerTransactionInfo?.transactionDateAndTime,
      onSuccess: () => {
        if (onRefresh) {
          onRefresh();
        }
      },
    });
  }, [data, data2, navigation, onRefresh]);

  const openCancelModalWU = useCallback(() => {
    cancelRefWU.current?.open();
  }, []);

  const mg_amend = useCallback(() => {
    if (!data || !data2) {
      return;
    }

    navigation.navigate(PrivateRoutes.DASHBOARD.MONEYGRAM_AMEND, {
      id: data.id,
      country: data2.beneficiaryDetails?.beneficiary?.countryCode,
      beneficiaryId: data2.beneficiaryDetails?.beneficiary?.beneficiaryId,
      firstName: data2.beneficiaryDetails?.beneficiary?.firstName,
      lastName: data2.beneficiaryDetails?.beneficiary?.lastName,
      fullName: data2.beneficiaryDetails?.beneficiary?.accountHolderName,
      middleName: (data2.beneficiaryDetails?.beneficiary as any)?.fatherName,
    });
  }, [data, data2, navigation]);

  const tf_amend = useCallback(() => {
    if (!data || !data2 || !userWallets[0]) {
      return;
    }

    const names =
      data2?.beneficiaryDetails?.beneficiary?.accountHolderName?.split(' ');
    let firstName, secondName, lastName, secondLastName;
    if (names?.length === 4) {
      [firstName, secondName, secondLastName, lastName] = names;
    } else if (names?.length === 2) {
      [firstName, lastName] = names;
    }

    navigation.navigate(PrivateRoutes.REMITTANCE.AMEND_TRANSFAST, {
      sourceWalletNumber: userWallets[0].id,
      transactionReferenceNumber: data2.transactionReferenceId,
      transactionDetails: {
        beneficiaryId: data2.beneficiaryId,
        fullName: data2.beneficiaryDetails?.beneficiary?.accountHolderName,
        country: data2.beneficiaryDetails?.beneficiary?.countryCode,
        deliveryOption: data2.beneficiaryDetails?.beneficiary?.deliveryOption,
        firstName,
        secondName,
        lastName,
        secondLastName,
      },
      onSuccess: onRefresh,
    });
  }, [data, data2, navigation, userWallets, onRefresh]);

  const openResolve = useCallback(() => {
    if (!data || !data2) {
      return;
    }

    if (
      data2.transactionRequestType ===
      Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER
    ) {
      navigation.navigate(PrivateRoutes.REMITTANCE.TRANSFAST_MANUAL_RESOLVE, {
        transactionDetails: data2,
        onSuccess: onRefresh,
      });
    } else {
      navigation.navigate(PrivateRoutes.DASHBOARD.MONEYGRAM_RESOLVE, {
        transactionDetails: data2,
        onSuccess: onRefresh,
      });
    }
  }, [data, data2, navigation, onRefresh]);

  const helpAndSupport = useCallback(
    (nav: 'international' | 'local') => {
      if (!data || !data2) {
        return;
      }

      // Both local and international navigate directly to the createTicket (describe) screen
      const selectedTransaction = {
        transactionReferenceId: data.id,
        deliveryOption: data2.beneficiaryDetails?.beneficiary?.deliveryOption,
        transactionStatus:
          data2.externalTransactionStatus ||
          data2.consumerTransactionInfo?.externalTransactionStatus,
        transactionRequestType: data2.transactionRequestType,
        amount: data2.amount,
        transactionDateAndTime: data2.transactionDateAndTime,
        counterpartPartyNameEn: data2.counterpartPartyNameEn,
        counterpartBeneficiaryName: data2.counterpartBeneficiaryName,
      };

      // Classification codes from Util.Constants.HELP_AND_SUPPORT:
      // International: INTERNATIONAL_TRANSFER.DELAY = 'SELECTED'
      // Local: LOCAL_TRANSFER.DELAY_CREATING_TRANSACTION_BENEFICIARY = 'NCC0003'
      const isInternational = nav === 'international';
      const classificationCode = isInternational
        ? TICKET_CLASSIFICATION_CODES.INTERNATIONAL_TRANSFER.DELAY
        : TICKET_CLASSIFICATION_CODES.LOCAL_TRANSFER.DELAY_CREATING_TRANSACTION_BENEFICIARY;

      navigation.navigate(PrivateRoutes.HELP_CENTER, {
        screen: HELP_CENTER_ROUTES.createTicket,
        params: {
          classificationCode,
          selectedTransaction,
        },
      });
    },
    [data, data2, navigation]
  );

  const getReTransferDetails = useCallback(() => {
    if (!data2) {
      return null;
    }

    switch (data2.transactionRequestType) {
      case 'PAY_MONEY_GRAM':
        return {
          amount: data2.amount?.originalLocalValue,
          MTO: 'MoneyGram',
          deliveryOption: data2.beneficiaryDetails?.beneficiary?.deliveryOption,
        };
      case 'H2H_ACCOUNT_DEPOSIT':
        return {
          amount: data2.amount?.originalLocalValue,
          convertedAmount: data2.amount?.value,
          MTO: 'H2H',
          deliveryOption: 'BANK_DEPOSIT',
        };
      case 'H2H_CASH':
        return {
          amount: data2.amount?.originalLocalValue,
          convertedAmount: data2.amount?.value,
          MTO: 'H2H',
          deliveryOption: 'WILL_CALL',
        };
      case 'H2H_WALLET_TRANSFER':
        return {
          amount: data2.amount?.originalLocalValue,
          convertedAmount: data2.amount?.value,
          MTO: 'H2H',
          deliveryOption: 'DIRECT_TO_ACCT',
        };
      default:
        return null;
    }
  }, [data2]);

  const reTransfer = useCallback(async () => {
    if (!data2) {
      return;
    }

    if (
      data2.transactionRequestType ===
      Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER
    ) {
      try {
        const response =
          await API.API_Calls.Musand.getMusanedLaborersInformation({});
        const laborDetails = response?.laborInfoList?.find((labor) => {
          return labor.laborName === data2.counterpartPartyNameEn;
        });

        if (!laborDetails) {
          throw new Error('Labor details not found');
        }

        // Navigate to Musand stack first, then to the PayEmployeeSalary screen
        navigation.navigate(PrivateRoutes.MUSAND.EMPLOYEE_SALARIES, {
          screen: PrivateRoutes.MUSAND.PAY_EMPLOYEE_SALARY,
          params: {
            details: laborDetails,
            transactionDetails: musandSalaryDetails,
          },
        });
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    } else {
      navigation.navigate(ModalRoutes.REMITTANCE.INTERNATIONAL_TRANSFER, {
        beneficiaryId:
          data2.beneficiaryId ||
          data2.beneficiaryDetails?.beneficiary?.beneficiaryId,
        refreshBeneficiaries: () => {},
        initialStep: 2,
        reTransferDetails: getReTransferDetails(),
      });
    }
  }, [data2, navigation, dispatch, getReTransferDetails, musandSalaryDetails]);

  const reTransferLocalTransaction = useCallback(() => {
    if (!data2) {
      return;
    }
    // Navigate to new Local Transfer flow with beneficiary data
    navigation.navigate(PrivateRoutes.TRANSFERS.LOCAL_TRANSFER.LOCAL_TRANSFER, {
      beneficiaryId: data2.counterpartBeneficiaryId || data2.beneficiaryId,
      beneficiaryName:
        data2.counterpartBeneficiaryName || data2.counterpartPartyNameEn,
      iban: data2.counterpartIBAN || '',
      amount: data2.amount?.originalLocalValue,
      isResend: true,
    });
  }, [data2, navigation]);

  const onViewInvoice = useCallback(() => {
    if (!data2) {
      return;
    }

    navigation.navigate(PrivateRoutes.DASHBOARD.TAX_INVOICE_PDF, {
      transactionId: data2.transactionReferenceId,
    });
  }, [data2, navigation]);

  const openSurvey = useCallback(() => {
    if (!data2) {
      return;
    }

    navigation.navigate(ModalRoutes.SURVEYS.SURVEY, {
      templateId: surveyType,
      recordId: data2?.transactionReferenceId,
    });
  }, [data2, navigation, surveyType]);

  const getMTOConstant = useCallback(() => {
    if (!data2) {
      return null;
    }

    switch (data2.transactionRequestType) {
      case 'TRANSFAST_TRANSFER':
        return Util.Constants.TRANSFER_OPTIONS.TRANSFAST;
      case 'PAY_MONEY_GRAM':
        return Util.Constants.TRANSFER_OPTIONS.MONEYGRAM;
      case 'H2H_ACCOUNT_DEPOSIT':
      case 'H2H_CASH':
      case 'H2H_WALLET_TRANSFER':
        return Util.Constants.TRANSFER_OPTIONS.H2H;
      case 'WU_CASH_TRANSFER':
      case 'WU_ACCOUNT_DEPOSIT':
      case 'WU_WALLET_TRANSFER':
        return Util.Constants.TRANSFER_OPTIONS.WU;
      default:
        return null;
    }
  }, [data2]);

  const playGame = useCallback(() => {
    if (!data2) {
      return;
    }

    navigation.navigate(ModalRoutes.REMITTANCE.INTERNATIONAL_TRANSFER_GAME, {
      mto: getMTOConstant(),
      gameType: Util.Constants.TRANSFER_GAME_TYPE.SCRATCH_GAME,
      initialStep: 1,
      transactionId: (data2 as any).campaignDetails?.transactionId,
      transactionAmount: Number(data2.amount?.originalLocalValue),
      campaignId: (data2 as any).campaignDetails?.campaignId,
      voucherValue: (data2 as any).campaignDetails?.voucherValue,
      voucherName: (data2 as any).campaignDetails?.voucherName,
      deliveryOption: data2.beneficiaryDetails?.beneficiary?.deliveryOption,
      countryCode: data2.beneficiaryDetails?.beneficiary?.countryCode,
      onSuccess: onRefresh,
    });
  }, [data2, navigation, getMTOConstant, onRefresh]);

  const getTransactionDetails = useMemo(() => {
    if (!data2) {
      return undefined;
    }

    switch (data2?.transactionRequestType) {
      case Util.Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER:
        return {
          transactionDateAndTime:
            data2.consumerTransactionInfo?.transactionDateAndTime,
          transactionRequestType: t(
            `general.transactionRequestType.${data2.transactionRequestType}`
          ),
          transactionRequestTypeValue: data2.transactionRequestType,
          referenceNumber: data2.consumerTransactionInfo?.externalTransactionId,
          urpayReference: data2.consumerTransactionInfo?.transactionReferenceId,
          MTO: Util.Constants.TRANSFER_OPTIONS.WU,
          deliveryOption: data2.beneficiaryDetails?.beneficiary?.deliveryOption,
          receivedCurrency:
            data2.consumerTransactionInfo?.originalAmount?.currency,
          receivedAmount: data2.consumerTransactionInfo?.originalAmount?.value,
          sendAmount: data2.consumerTransactionInfo?.originalLocalAmount?.value,
          status: GetTxnType(
            WUMapping[
              `${data2.consumerTransactionInfo?.externalTransactionStatus || data2.consumerTransactionInfo?.status}_${data2.transactionRequestType}`
            ]
              ? WUMapping[
                  `${data2.consumerTransactionInfo?.externalTransactionStatus || data2.consumerTransactionInfo?.status}_${data2.transactionRequestType}`
                ]
              : data2.consumerTransactionInfo?.externalTransactionStatus
          ),
          receiver: data2.beneficiaryDetails?.beneficiary?.accountHolderName,
          service: t('IntTransfer.Providers.Header3'),
          transferOption: Util.Constants.TRANSFER_OPTIONS.WU,
          walletName:
            data2?.beneficiaryDetails?.moneyTransferOperators?.westernUnion
              ?.walletFullName,
          bankName:
            data2?.beneficiaryDetails?.moneyTransferOperators?.westernUnion
              ?.bankName,
        };

      case 'WORKER_SALARY_TRANSFER':
        return {
          transactionRequestType: data2.transactionRequestType,
          transactionRequestTypeValue: data2.transactionRequestType,
          receiver: languageUtil.translate({
            en: data2.counterpartPartyNameEn,
            ar: data2.counterpartPartyNameAr,
          }),
          sender: consumerFullName[i18n.language],
          salaryType: data2.musanedResponse?.salaryType,
          urpayReference: data2.transactionReferenceId,
          referenceNumber: data2.transactionReferenceId,
          transactionDateAndTime: data2?.transactionDateAndTime,
          sendAmount: data2.amount?.value,
          salaryDates:
            (data2.musanedResponse?.salaryDates?.length ?? 0) > 0
              ? data2.musanedResponse?.salaryDates
              : [moment(data2?.transactionDateAndTime).format('YYYY-MM')],
          justification: data2.musanedResponse?.justification,
          description: data2.musanedResponse?.description,
        };

      case 'TRANSFAST_TRANSFER':
        return {
          transactionDateAndTime:
            data2.consumerTransactionInfo?.transactionDateAndTime,
          transactionRequestType: t(
            `general.transactionRequestType.${data2.transactionRequestType}`
          ),
          transactionRequestTypeValue: data2.transactionRequestType,
          urpayReferenceNumber:
            data2.consumerTransactionInfo?.transactionReferenceId,
          referenceNumber: data2.consumerTransactionInfo?.externalTransactionId,
          urpayReference: data2.consumerTransactionInfo?.transactionReferenceId,
          MTO: Util.Constants.TRANSFER_OPTIONS.TRANSFAST,
          deliveryOption: data2.beneficiaryDetails?.beneficiary?.deliveryOption,
          transferOption: Util.Constants.TRANSFER_OPTIONS.TRANSFAST,
          receivedCurrency:
            data2.consumerTransactionInfo?.originalAmount?.currency,
          receivedAmount: data2.consumerTransactionInfo?.originalAmount?.value,
          sendAmount: data2.consumerTransactionInfo?.originalLocalAmount?.value,
          status: GetTxnType(
            data2.externalTransactionStatus ||
              data2.consumerTransactionInfo?.externalTransactionStatus ||
              ''
          ),
          receiver: data2.beneficiaryDetails?.beneficiary?.accountHolderName,
          service: t('beneficiaries.Transfast'),
          walletName:
            data2?.beneficiaryDetails?.moneyTransferOperators?.transfast
              ?.PayingBranchName,
          bankName:
            data2?.beneficiaryDetails?.moneyTransferOperators?.transfast
              ?.bankName,
        };

      case 'PAY_MONEY_GRAM': {
        let bankName;
        try {
          const dynamicFields =
            data2?.beneficiaryDetails?.moneyTransferOperators?.moneyGram
              ?.dynamicFields;
          if (dynamicFields && typeof dynamicFields === 'string') {
            const moneyGramInfo = JSON.parse(dynamicFields);
            const bankNameArr = moneyGramInfo?.keyValuePair?.filter(
              (obj: any) => Object.keys(obj).includes('BANKNAME')
            );
            if (bankNameArr?.length > 0) {
              bankName = bankNameArr[0]?.BANKNAME;
            }
          }
        } catch (error) {
          console.error('Failed to parse MoneyGram dynamic fields:', error);
        }
        return {
          transactionDateAndTime:
            data2.consumerTransactionInfo?.transactionDateAndTime,
          transactionRequestType: t(
            `general.transactionRequestType.${data2.transactionRequestType}`
          ),
          transactionRequestTypeValue: data2.transactionRequestType,
          referenceNumber: data2.consumerTransactionInfo?.externalTransactionId,
          urpayReference: data2.consumerTransactionInfo?.transactionReferenceId,
          MTO: Util.Constants.TRANSFER_OPTIONS.MONEYGRAM,
          transferOption: Util.Constants.TRANSFER_OPTIONS.MONEYGRAM,
          deliveryOption: data2.beneficiaryDetails?.beneficiary?.deliveryOption,
          receivedCurrency:
            data2.consumerTransactionInfo?.originalAmount?.currency,
          receivedAmount: data2.consumerTransactionInfo?.originalAmount?.value,
          sendAmount: data2.amount.originalLocalValue,
          status: GetTxnType(
            data2.externalTransactionStatus ||
              data2.consumerTransactionInfo?.externalTransactionStatus ||
              ''
          ),
          receiver: data2.beneficiaryDetails?.beneficiary?.accountHolderName,
          service: t('IntTransfer.TransferDet.Header1'),
          message: t('beneficiaries.messages.MGLocations'),
          bankName,
          walletName:
            data2.beneficiaryDetails?.moneyTransferOperators?.moneyGram
              ?.agentName,
          receivedCountryISO:
            data2.beneficiaryDetails?.beneficiary?.countryCode,
        };
      }

      case 'H2H_ACCOUNT_DEPOSIT':
      case 'H2H_CASH':
      case 'H2H_WALLET_TRANSFER':
        return {
          transactionDateAndTime:
            data2.consumerTransactionInfo?.transactionDateAndTime,
          transactionRequestType: t(
            `general.transactionRequestType.${data2.transactionRequestType}`
          ),
          transactionRequestTypeValue: data2.transactionRequestType,
          referenceNumber: data2.consumerTransactionInfo?.externalTransactionId,
          urpayReference: data2.consumerTransactionInfo?.transactionReferenceId,
          MTO: Util.Constants.TRANSFER_OPTIONS.H2H,
          transferOption: Util.Constants.TRANSFER_OPTIONS.H2H,
          deliveryOption: data2.beneficiaryDetails?.beneficiary?.deliveryOption,
          receivedCurrency:
            data2.consumerTransactionInfo?.originalAmount?.currency,
          receivedAmount: data2.consumerTransactionInfo?.originalAmount?.value,
          sendAmount: data2.consumerTransactionInfo?.originalLocalAmount?.value,
          status: GetTxnType(
            H2HExternalStateMapping[
              `${data2.consumerTransactionInfo?.externalTransactionStatus}_${data2.beneficiaryDetails?.beneficiary?.deliveryOption || data2.transactionRequestType}`
            ]
          ),
          receiver: data2.beneficiaryDetails?.beneficiary?.accountHolderName,
          service: t('IntTransfer.TransferDet.Header2'),
          bankName:
            data2.beneficiaryDetails?.moneyTransferOperators?.hostToHost?.bank
              ?.bankNameEn,
          walletName:
            data2.beneficiaryDetails?.moneyTransferOperators?.hostToHost?.wallet
              ?.walletName,
        };

      case Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_ACCOUNT_DEPOSIT:
        return {
          transactionDateAndTime:
            data2.consumerTransactionInfo?.transactionDateAndTime,
          transactionRequestType: t(
            `general.transactionRequestType.${data2.transactionRequestType}`
          ),
          transactionRequestTypeValue: data2.transactionRequestType,
          referenceNumber: data2.consumerTransactionInfo?.externalTransactionId,
          urpayReference: data2.consumerTransactionInfo?.transactionReferenceId,
          MTO: Util.Constants.TRANSFER_OPTIONS.RIA,
          deliveryOption: data2.beneficiaryDetails?.beneficiary?.deliveryOption,
          transferOption: Util.Constants.TRANSFER_OPTIONS.RIA,
          receivedCurrency:
            data2.consumerTransactionInfo?.originalAmount?.currency,
          receivedAmount: data2.consumerTransactionInfo?.originalAmount?.value,
          sendAmount: data2.consumerTransactionInfo?.originalLocalAmount?.value,
          status: GetTxnType(data2.externalTransactionStatus || ''),
          receiver: data2.beneficiaryDetails?.beneficiary?.accountHolderName,
          service: t('beneficiaries.ria'),
          receivedCountryISO:
            data2.beneficiaryDetails?.beneficiary?.countryCode,
          // Add RIA pin code field for RIA_CASH transactions
          ...(data2?.transactionRequestType ===
            Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH && {
            riaPinCode:
              data2.consumerTransactionInfo?.additionalExternalTransactionId,
          }),
        };

      case Util.Constants.TRANSACTION_REQUEST_TYPES.GLOBAL_WALLET_TRANSFER:
        return {
          transactionDateAndTime:
            data2.consumerTransactionInfo?.transactionDateAndTime,
          transactionRequestType: t(
            `general.transactionRequestType.${data2.originalTransactionRequestType}`
          ),
          transactionRequestTypeValue: data2.originalTransactionRequestType,
          referenceNumber: data2.consumerTransactionInfo?.externalTransactionId,
          urpayReference: data2.consumerTransactionInfo?.transactionReferenceId,
          MTO: Util.Constants.TRANSFER_OPTIONS.GLOBAL_WALLET,
          deliveryOption: data2.beneficiaryDetails?.beneficiary?.deliveryOption,
          receivedCurrency:
            data2.consumerTransactionInfo?.originalAmount?.currency,
          receivedAmount: data2.consumerTransactionInfo?.originalAmount?.value,
          sendAmount: data2.consumerTransactionInfo?.originalLocalAmount?.value,
          status: GetTxnType(
            WUMapping[
              `${data2.consumerTransactionInfo?.externalTransactionStatus || data2.consumerTransactionInfo?.status}_${data2.transactionRequestType}`
            ]
              ? WUMapping[
                  `${data2.consumerTransactionInfo?.externalTransactionStatus || data2.consumerTransactionInfo?.status}_${data2.transactionRequestType}`
                ]
              : data2.consumerTransactionInfo?.externalTransactionStatus
          ),
          receiver: data2.beneficiaryDetails?.beneficiary?.accountHolderName,
          service: t('neopGlobalWallet.Dets.Label1'),
          transferOption: Util.Constants.TRANSFER_OPTIONS.WU,
          walletName: getMoneyTransferWalletName(data2),
          bankName:
            data2?.beneficiaryDetails?.moneyTransferOperators?.westernUnion
              ?.bankName,
        };

      case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_IPS:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_BANK:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_BANK:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_SARIE:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.BANK_TOPUP: {
        const isIncoming = data2.transactionType === TransactionType.CREDIT;
        return {
          transactionRequestType: data2.transactionRequestType,
          transactionRequestTypeValue: data2.transactionRequestType,
          transactionDateAndTime: data2.transactionDateAndTime,
          referenceNumber: data2.externalTransactionId,
          urpayReference: data2.transactionReferenceId,
          receiver: isIncoming
            ? data2.remitterName
            : data2.counterpartBeneficiaryName,
          ibanNumber: data2.counterpartIBAN,
          sendAmount: data2.amount?.value,
          receivedCurrency: data2.amount?.currency,
          isIncoming,
        };
      }

      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE:
        return {
          transactionRequestType: data2.transactionRequestType,
          transactionRequestTypeValue: data2.transactionRequestType,
          transactionDateAndTime: data2.transactionDateAndTime,
          referenceNumber: data2.externalTransactionId,
          urpayReference: data2.transactionReferenceId,
          receiver:
            languageUtil.translate({
              en: data2.counterpartPartyNameEn,
              ar: data2.counterpartPartyNameAr,
            }) || data2.counterpartMobileNumber,
          sendAmount: data2.amount?.value,
          receivedCurrency: data2.amount?.currency,
        };

      default:
        return undefined;
    }
  }, [data2, t, consumerFullName, i18n.language, getMoneyTransferWalletName]);

  const actionsList = useMemo(() => {
    if (!data) {
      return [];
    }

    const actions = [...(data?.actionsList || [])];
    const {vat, fees} = data.invoiceData || {};

    if (
      (vat && parseFloat(vat.toString()) > 0) ||
      (fees && parseFloat(fees.toString()) > 0)
    ) {
      actions.push(Util.Constants.ACTIONS_LIST.INVOICE);
    }

    // Local/W2W transactions get the generic SHARE action from the legacy
    // mapper; route them to the same rich share sheet as international once
    // we have mapped share data for them.
    const shareIndex = actions.indexOf(Util.Constants.ACTIONS_LIST.SHARE);
    if (shareIndex !== -1 && getTransactionDetails) {
      actions[shareIndex] = Util.Constants.ACTIONS_LIST.SHARE_INTERNATIONAL_TRANSFER;
    }

    return actions;
  }, [data, getTransactionDetails]);

  const getActionConfig = useCallback(
    (action: string): IActionItem | null => {
      switch (action) {
        case Util.Constants.ACTIONS_LIST.PLAY_GAME:
          return {
            label: {key: 'PlayGame.Button'},
            iconName: 'PlayGameTransactionDetail',
            onPress: playGame,
            type: 'primary_default',
          };

        case Util.Constants.ACTIONS_LIST.SHARE:
          return {
            label: {key: 'general.share'},
            iconName: 'ShareTransactonDetal',
            onPress: share,
            type: 'primary_default',
          };

        case Util.Constants.ACTIONS_LIST.SHARE_INTERNATIONAL_TRANSFER:
          return {
            label: {key: 'general.share'},
            iconName: 'ShareTransactonDetal',
            onPress: shareInternationalTransfer,
            type: 'primary_default',
          };

        case Util.Constants.ACTIONS_LIST.SPLIT:
          return {
            label: {key: 'general.split'},
            iconName: 'SplitTransactionDetail',
            onPress: splitExpense,
            type: 'primary_default',
          };

        case Util.Constants.ACTIONS_LIST.CANCEL_TRANSFER:
          return {
            label: {key: 'general.mg_cancel'},
            iconName: 'cancel',
            onPress: cancelTransaction,
            type: 'primary_default',
          };

        case Util.Constants.ACTIONS_LIST.TRANSFAST_AMEND:
          return {
            label: {key: 'moneyGram.amend'},
            iconName: 'EditTransactionDetal',
            onPress: tf_amend,
            type: 'primary_default',
          };

        case Util.Constants.ACTIONS_LIST.MONEYGRAM_AMEND:
          return {
            label: {key: 'moneyGram.amend'},
            iconName: 'EditTransactionDetal',
            onPress: mg_amend,
            type: 'primary_default',
          };

        case Util.Constants.ACTIONS_LIST.H2H_CANCEL:
          return {
            label: {key: 'general.mg_cancel'},
            iconName: 'cancel',
            onPress: () => openCancelModalH2H(true),
            type: 'primary_default',
          };

        case Util.Constants.ACTIONS_LIST.H2H_AMEND:
          return {
            label: {key: 'moneyGram.amend'},
            iconName: 'EditTransactionDetal',
            onPress: openAmendModalH2H,
            type: 'primary_default',
          };

        case Util.Constants.ACTIONS_LIST.DISPUTE:
          return {
            label: {key: 'cards.dispute'},
            iconName: 'DisputeTransactionDetail',
            onPress: dispute,
            type: 'primary_default',
          };

        case Util.Constants.ACTIONS_LIST.INVOICE:
          return {
            label: {key: 'Invoice.Button'},
            iconName: 'InvoiceTransactionDetail',
            onPress: onViewInvoice,
            type: 'primary_default',
          };

        case Util.Constants.ACTIONS_LIST.RATE:
          return {
            label: {key: 'survey.rate'},
            iconName: 'RateTransactionDetal',
            onPress: openSurvey,
            type: 'primary_default',
          };

        case Util.Constants.ACTIONS_LIST.RESOLVE:
          if (
            data2?.transactionRequestType ===
            Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM
          ) {
            return {
              label: {key: 'moneyGram.resolve'},
              iconName: 'SplitTransactionDetail',
              onPress: openResolve,
              type: 'primary_default',
            };
          }
          return null;

        case Util.Constants.ACTIONS_LIST.RESEND:
          return {
            label: {key: 'General.reTransfer'},
            iconName: 'ReTransferTransactionDetail',
            onPress: reTransfer,
            type: 'primary_default',
          };

        case Util.Constants.ACTIONS_LIST.RESEND_LOCAL_TRANSACTION:
          return {
            label: {key: 'General.reTransfer'},
            iconName: 'ReTransferTransactionDetail',
            onPress: reTransferLocalTransaction,
            type: 'primary_default',
          };

        case Util.Constants.ACTIONS_LIST.HELP_SUPPORT_INERNATIONAL:
          if (helpAndSupportFlag) {
            return null;
          }
          return {
            label: {key: 'SupportTicket.Button'},
            iconName: 'SupportTransactionDetal',
            onPress: () => helpAndSupport('international'),
            type: 'primary_default',
          };

        case Util.Constants.ACTIONS_LIST.HELP_SUPPORT_LOCAL:
          if (helpAndSupportFlag) {
            return null;
          }
          return {
            label: {key: 'SupportTicket.Button'},
            iconName: 'SupportTransactionDetal',
            onPress: () => helpAndSupport('local'),
            type: 'primary_default',
          };

        case Util.Constants.ACTIONS_LIST.TRANSFAST_CANCEL:
          return {
            label: {key: 'general.mg_cancel'},
            iconName: 'cancel',
            onPress: openTransFastCancelModal,
            type: 'primary_default',
          };

        case Util.Constants.ACTIONS_LIST.WU_CANCEL:
          return {
            label: {key: 'general.mg_cancel'},
            iconName: 'cancel',
            onPress: openCancelModalWU,
            type: 'primary_default',
          };

        default:
          return {
            label: {key: 'general.share'},
            iconName: 'ShareTransactonDetal',
            onPress: share,
            type: 'primary_default',
          };
      }
    },
    [
      t,
      data2,
      helpAndSupportFlag,
      playGame,
      share,
      shareInternationalTransfer,
      splitExpense,
      cancelTransaction,
      tf_amend,
      mg_amend,
      openCancelModalH2H,
      openAmendModalH2H,
      dispute,
      onViewInvoice,
      openSurvey,
      openResolve,
      reTransfer,
      reTransferLocalTransaction,
      helpAndSupport,
      openTransFastCancelModal,
      openCancelModalWU,
    ]
  );
  const actionConfigs = useMemo(() => {
    const configs = actionsList
      .map((action) => getActionConfig(action))
      .filter((config): config is IActionItem => config !== null);

    const isCancelAction = (action: string) => {
      return [
        Util.Constants.ACTIONS_LIST.CANCEL_TRANSFER,
        Util.Constants.ACTIONS_LIST.H2H_CANCEL,
        Util.Constants.ACTIONS_LIST.TRANSFAST_CANCEL,
        Util.Constants.ACTIONS_LIST.WU_CANCEL,
      ].includes(action);
    };

    let firstNonCancelIndex = -1;

    return configs.map((config, index) => {
      const action = actionsList[index];
      const isCancel = action && isCancelAction(action);

      if (isCancel) {
        return {
          ...config,
          type: 'negative_state' as const,
        };
      }

      if (firstNonCancelIndex === -1) {
        firstNonCancelIndex = index;
      }

      return {
        ...config,
        type:
          index === firstNonCancelIndex
            ? ('primary_default' as const)
            : ('secondary_default' as const),
      };
    });
  }, [actionsList, getActionConfig]);

  return {
    actionsList,
    actionConfigs,
    addExpenseRef,
    cancelTransFastRef,
    cancelRefH2H,
    amendRefH2H,
    cancelRefWU,
    shareInternationalRef,
    qattaRef,
    cancelModalRef,
    openTransFastCancelModal,
    openCancelModalH2H,
    openAmendModalH2H,
    openCancelModalWU,
    shareInternationalTransfer,
    splitExpense,
    cancelTransaction,
    openResolve,
    getTransactionDetails,
    handleQattaNavigation,
  };
};
