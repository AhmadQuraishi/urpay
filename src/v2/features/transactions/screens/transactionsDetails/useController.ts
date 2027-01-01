import { useCallback, useMemo, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import API from 'src/api';
import { Util } from 'urpay/utils';
import {
  MappedTransactionDetails,
  TransactionDetailsRequest,
} from 'src/v2/features/transactions/apis/transactions.types';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserConsumerId, getUserWallets } from 'urpay/redux/redux.selectors';
import _ from 'lodash';
import TransactionsMapping from 'src/v2/features/transactions/apis/transactions.mapping';
import { GetTransactionListData } from 'urpay/utils/FUNC/TransactionListData';
import { useSurveyGetStatus } from 'src/v2/features/transactions/hooks/useSurveyGetStatus';
import { useGetAgentName } from 'src/v2/features/transactions/hooks/useGetAgentName';
import {
  isInternationalTransaction,
  isCardTransactionType,
  isSawaRechargeTransaction,
  getSurveyTypeByTransactionType,
} from 'src/v2/features/transactions/utils/utils';
import type { SurveyTemplateType } from 'src/v2/features/transactions/constants/constants';

interface UseTransactionDetailsControllerProps {
  referenceId: string;
  walletNumber?: string;
  enriched?: boolean;
  txnType?: string;
  cashbackReward?: {value: number; currency: string};
}

interface UseTransactionDetailsControllerReturn {
  mappedData: MappedTransactionDetails | null;
  loading: boolean;
  loadTransaction: () => Promise<void>;
  surveyType?: SurveyTemplateType;
  musandSalaryDetails?: any
}

const useTransactionDetailsController = ({
  referenceId,
  walletNumber: propWalletNumber,
  enriched = false,
  txnType,
  cashbackReward,
}: UseTransactionDetailsControllerProps): UseTransactionDetailsControllerReturn => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const userWallets = useSelector(getUserWallets);
  const consumerId = useSelector(getUserConsumerId);
  const { getStatus } = useSurveyGetStatus();
  const { getAgentName } = useGetAgentName();
  let [mappedData, setMappedData] = useState<MappedTransactionDetails | null>(
    null
  );
  const [musandSalaryDetails, setMusandSalaryDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  const api = useMemo(
    () => ({
      transfers: API.API_Calls.Transfers,
      moneyGram: API.API_Calls.MoneyGram,
      payments: API.API_Calls.Payments,
      splitwise: API.API_Calls.Splitwise,
      musand: API.API_Calls.Musand,
      transfast: API.API_Calls.Transfast,
      survey: API.API_Calls.Survey,
      cards: API.API_Calls.Cards,
    }),
    []
  );

  const walletNumber = useMemo(() => {
    return propWalletNumber ?? userWallets[0]?.id;
  }, [propWalletNumber, userWallets]);

  const surveyType = useMemo(() => {
    return txnType ? getSurveyTypeByTransactionType(txnType) : undefined;
  }, [txnType]);

  // Fetch split/share information
  const checkTransactionSplitShare = useCallback(
    async (transactionId: string, transactionRequestType: string) => {
      try {
        const response = await api.splitwise.checkTransactionSplitShare({
          transactionId,
          transactionRequestType,
        });

        if (!response || (response as any).withError === true) {
          return { showSplit: false, alreadySplitted: false };
        }

        return response;
      } catch (e) {
        console.error('checkTransactionSplitShare error:', e);
        return { showSplit: false, alreadySplitted: false };
      }
    },
    [api.splitwise]
  );

  const getInternationalDetail = useCallback(
    async (trxRefNum: string) => {
      try {
        const response = await api.transfers.transactionDetailsInternational({
          trxRefNum,
          walletNumber,
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return null;
        }

        return response.body;
      } catch (e) {
        console.error('getInternationalDetail error:', e);
        return null;
      }
    },
    [api.transfers, walletNumber, dispatch]
  );

  // Fetch MoneyGram details
  const getMoneyGramDetails = useCallback(async () => {
    try {
      const response = await api.moneyGram.getMoneygramDetails({
        txnRefNum: referenceId,
        walletNum: walletNumber,
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return null;
      }

      return response.body;
    } catch (e) {
      console.error('getMoneyGramDetails error:', e);
      return null;
    }
  }, [api.moneyGram, referenceId, walletNumber, dispatch]);

  const fetchMTOAdditionalInfo = useCallback(
    async (txnId: string, mto: string, beneficiaryId?: string) => {
      try {
        const response = beneficiaryId
          ? await api.transfast.getMTOAdditionalInfo(txnId, mto, beneficiaryId)
          : await api.transfast.getMTOAdditionalInfo(txnId, mto);

        if (response.withError) {
          console.error('fetchMTOAdditionalInfo error:', response.errorCode);
          return null;
        }

        return response.body;
      } catch (e) {
        console.error('fetchMTOAdditionalInfo error:', e);
        return null;
      }
    },
    [api.transfast]
  );

  const fetchMusanedDetails = useCallback(
    async (externalTransactionId: string) => {
      try {
        const response = await api.musand.getMusanedTransactionDetails(
          externalTransactionId
        );

        if (response.withError) {
          console.error('fetchMusanedDetails error:', response.errorCode);
          return null;
        }

        return response.body;
      } catch (e) {
        console.error('fetchMusanedDetails error:', e);
        return null;
      }
    },
    [api.musand]
  );

  const cardCallingToSaveXlistVpanToken = useCallback(async () => {
    if (
      API.headerData.cardsToken === undefined ||
      API.headerData.cardsToken === null
    ) {
      if (!consumerId) {
        console.warn('consumerId is not available');
        return;
      }

      try {
        const response = await API.API_Calls.Cards.getCardsListInquiry({
          consumerId: consumerId,
        });
        API.setHeaderData({ cardsToken: response.body.cardsListToken });
      } catch (error) {
        console.error('cardCallingToSaveXlistVpanToken error:', error);
      }
    }
  }, [consumerId]);

  const getTxnDetails =
    useCallback(async (): Promise<MappedTransactionDetails | null> => {
      if (!walletNumber || !referenceId) {
        const msg = 'Missing walletNumber or referenceId';
        dispatch(SetToast(msg, 'danger'));
        return null;
      }

      try {
        const req: TransactionDetailsRequest = {
          walletNumber,
          trxRefNum: referenceId,
        };

        const response = await api.transfers.transactionDetails(req, enriched);

        if (response.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          // Navigate back to transaction screen on backend error
          navigation.goBack();
          return null;
        }

        const transactionData = response.body;
        const transactionRequestType = transactionData?.transactionRequestType;

        // Build the base result object
        const result: any = {
          transaction: transactionData,
        };

        // Handle split info - use isSplittable from the wallet-app transaction response
        // (available from the enriched endpoint, and may be present in non-enriched too).
        // Only fall back to the Splitwise check when isSplittable is absent from the response.
        if (typeof transactionData.isSplittable === 'boolean') {
          result.splitInfo = {
            showSplit: transactionData.isSplittable,
            alreadySplitted: !transactionData.isSplittable,
          };
        } else {
          result.splitInfo = await checkTransactionSplitShare(
            referenceId,
            transactionRequestType
          );
        }

        const isInternational = isInternationalTransaction(
          transactionRequestType
        );

        // Only fetch international details for international transactions
        if (isInternational) {
          result.internationalDetails =
            await getInternationalDetail(referenceId);

          // Handle MoneyGram specific logic
          if (
            transactionRequestType ===
            Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM
          ) {
            const moneygramResponse = await getMoneyGramDetails();

            if (moneygramResponse) {
              moneygramResponse.transactionRequestType = transactionRequestType;
              result.transaction = {
                ...moneygramResponse,
                amount: transactionData.amount, // Keep original amount
              };
            }

            // Add null check before accessing consumerTransactionInfo
            if (
              result.internationalDetails?.consumerTransactionInfo
                ?.externalTransactionId
            ) {
              result.moneyGramInfo = await fetchMTOAdditionalInfo(
                result.internationalDetails.consumerTransactionInfo
                  .externalTransactionId,
                Util.Constants.TRANSFER_OPTIONS.MONEYGRAM,
                result.transaction?.beneficiaryId
              );

              // Fetch agent name with null checks
              if (result.internationalDetails?.beneficiaryDetails) {
                const agentNameRes = await getAgentName(
                  result.internationalDetails.beneficiaryDetails
                    .moneyTransferOperators?.moneyGram?.agentId,
                  result.internationalDetails.beneficiaryDetails.beneficiary
                    ?.countryCode,
                  result.internationalDetails.beneficiaryDetails.beneficiary
                    ?.receiverCurrency,
                  result.internationalDetails.beneficiaryDetails.beneficiary
                    ?.deliveryOption
                ).catch(console.log);

                if (agentNameRes) {
                  result.internationalDetails = _.merge(
                    {},
                    result.internationalDetails,
                    {
                      beneficiaryDetails: {
                        moneyTransferOperators: {
                          moneyGram: {
                            agentName: agentNameRes,
                          },
                        },
                      },
                    }
                  );
                }
              }
            }
          }

          // Handle TransFast specific logic
          if (
            transactionRequestType ===
            Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER
          ) {
            if (
              result.internationalDetails?.consumerTransactionInfo
                ?.externalTransactionId
            ) {
              result.transFastAdditionalInfo = await fetchMTOAdditionalInfo(
                result.internationalDetails.consumerTransactionInfo
                  .externalTransactionId,
                Util.Constants.TRANSFER_OPTIONS.TRANSFAST
              );
            }
          }

          if (
            [
              Util.Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER,
              Util.Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT,
              Util.Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER,
            ].includes(transactionRequestType)
          ) {
            result.wuAdditionalInfo = await fetchMTOAdditionalInfo(
              transactionData.externalTransactionId,
              Util.Constants.TRANSFER_OPTIONS.WU,
              transactionData.beneficiaryId
            );
          }

          if (
            [
              Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH,
              Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_ACCOUNT_DEPOSIT,
            ].includes(transactionRequestType) &&
            result.internationalDetails?.consumerTransactionInfo
              ?.externalTransactionId
          ) {
            result.riaInfo = await fetchMTOAdditionalInfo(
              result.internationalDetails.consumerTransactionInfo
                .externalTransactionId,
              Util.Constants.TRANSFER_OPTIONS.RIA
            );
          }
        }

        if (
          transactionRequestType ===
          Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER
        ) {
          result.musanedResponse = await fetchMusanedDetails(
            transactionData.externalTransactionId
          );
          setMusandSalaryDetails(result.musanedResponse);
        }

        let showSurvey = false;

        if (surveyType) {
          const status = await getStatus(
            {
              recordId: referenceId,
              templateId: surveyType,
            },
            true
          ).catch(console.log);
          showSurvey = Boolean(status?.surveyStatus && status?.templateEnabled);
        }

        result.showSurvey = showSurvey;

        const mergedTransaction = {
          ...result.transaction,
          ...result.transFastAdditionalInfo,
          ...result.moneyGramInfo,
          ...result.internationalDetails,
          musanedResponse: result.musanedResponse,
          wuAdditionalInfo: result.wuAdditionalInfo,
          riaInfo: result.riaInfo,
        };

        // Update result.transaction with merged data
        result.transaction = mergedTransaction;

        const mappedData = new TransactionsMapping(
          api.transfers.validate
        ).transactionDetailsEnrichedMapping(result);

        if (result.internationalDetails) {
          mappedData.transaction = {
            ...mappedData.transaction,
            consumerTransactionInfo:
              result.internationalDetails.consumerTransactionInfo,
            beneficiaryDetails: result.internationalDetails.beneficiaryDetails,
            externalTransactionStatus:
              result.internationalDetails.consumerTransactionInfo
                ?.externalTransactionStatus ||
              mappedData.transaction?.externalTransactionStatus,
          };
        }

        return mappedData;
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'Unknown error';
        dispatch(SetToast(API.getErrorMessage(errorMessage), 'danger'));
        navigation.goBack();
        return null;
      }
    }, [
      api.transfers,
      checkTransactionSplitShare,
      dispatch,
      enriched,
      fetchMTOAdditionalInfo,
      fetchMusanedDetails,
      getAgentName,
      getInternationalDetail,
      getMoneyGramDetails,
      getStatus,
      isInternationalTransaction,
      navigation,
      referenceId,
      surveyType,
      walletNumber,
    ]);

  const getCardTxnDetails =
    useCallback(async (): Promise<MappedTransactionDetails | null> => {
      if (!walletNumber || !referenceId) {
        const msg = 'Missing walletNumber or referenceId';
        dispatch(SetToast(msg, 'danger'));

        return null;
      }

      try {
        const response = await api.transfers.cardTransactionDetails({
          transactionReferenceNumber: referenceId,
          walletNumber,
        });
        if (response.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          // Navigate back to transaction screen on backend error
          navigation.goBack();
          return null;
        }

        let checkSplit: any = {
          showSplit: false,
          alreadySplitted: false,
        };

        // For both enriched and non-enriched card transactions, call the enriched
        // endpoint to get isSplittable (URL: transactions/{id}/enriched).
        // Fall back to the Splitwise check only when the enriched call fails or
        // returns no isSplittable value.
        const enrichedDetailsResponse = await api.transfers
          .transactionDetails({ trxRefNum: referenceId, walletNumber }, true)
          .catch(() => null);

        if (
          enrichedDetailsResponse &&
          !enrichedDetailsResponse.withError &&
          typeof enrichedDetailsResponse.body?.isSplittable === 'boolean'
        ) {
          checkSplit.showSplit = enrichedDetailsResponse.body.isSplittable;
          checkSplit.alreadySplitted =
            !enrichedDetailsResponse.body.isSplittable;
        } else {
          const splitResponse = await checkTransactionSplitShare(
            referenceId,
            response.body.transactionRequestType
          );
          checkSplit = splitResponse;
        }

        await cardCallingToSaveXlistVpanToken();
        let showSurvey = false;

        if (surveyType) {
          const status = await getStatus(
            {
              recordId: referenceId,
              templateId: surveyType,
            },
            true
          );
          showSurvey = Boolean(status?.surveyStatus && status?.templateEnabled);
        }

        const cardTransaction = cashbackReward
          ? {
              ...response.body,
              transactionRequestType:
                Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_CASHBACK,
              transactionType: Util.Constants.TRANSACTION_TYPES.CREDIT,
              amount: {
                ...response.body.amount,
                value: cashbackReward.value,
                currency: cashbackReward.currency,
                valueWithVatAndFee: cashbackReward.value,
                valueWithVatAndFeeCurrency: cashbackReward.currency,
                originalLocalValue: cashbackReward.value,
                originalLocalCurrency: cashbackReward.currency,
              },
            }
          : response.body;

        if (cashbackReward) {
          checkSplit = {showSplit: false, alreadySplitted: false};
        }

        const transactionData = {
          ...cardTransaction,
          showSurvey,
        };

        const dataForMapping = {
          ...transactionData,
          checkSplit,
        };

        const mapping =
          Util.Functions.GetTransactionDetailsData(dataForMapping);

        const transactionTransformed = GetTransactionListData(cardTransaction, {
          GetTxnType: Util.Functions.GetTxnType,
          GetNameBgColor: Util.Functions.GetNameBgColor,
          MoneyFormat: Util.Functions.MoneyFormat,
          MccIcons: Util.Functions.MccIcons,
        });

        // Step 7: Prepare final result
        const finalResult: any = {
          ...mapping,
          transaction: cardTransaction,
          transactionTransformed,
        };

        return finalResult as MappedTransactionDetails;
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'Unknown error';

        dispatch(SetToast(API.getErrorMessage(errorMessage), 'danger'));
        navigation.goBack();
        return null;
      }
    }, [
      walletNumber,
      referenceId,
      cashbackReward,
      dispatch,
      api.transfers,
      cardCallingToSaveXlistVpanToken,
      surveyType,
      getStatus,
      checkTransactionSplitShare,
      navigation,
    ]);

  const getSawaTxnDetails =
    useCallback(async (): Promise<MappedTransactionDetails | null> => {
      if (!walletNumber || !referenceId) {
        const msg = 'Missing walletNumber or referenceId';
        dispatch(SetToast(msg, 'danger'));
        return null;
      }

      try {
        const response = await api.payments.getSawaTransactionDetails({
          transactionReferenceNumber: referenceId,
          walletNumber,
        });

        if (response.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          // Navigate back to transaction screen on backend error
          navigation.goBack();
          return null;
        }

        let mapping = Util.Functions.GetTransactionDetailsData({
          ...response.body,
        });

        const transactionTransformed = GetTransactionListData(response.body, {
          GetTxnType: Util.Functions.GetTxnType,
          GetNameBgColor: Util.Functions.GetNameBgColor,
          MoneyFormat: Util.Functions.MoneyFormat,
          MccIcons: Util.Functions.MccIcons,
        });

        // Step 7: Prepare final result
        const finalResult: any = {
          ...mapping,
          transaction: response.body,
          transactionTransformed,
        };

        return finalResult as MappedTransactionDetails;
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'Unknown error';
        dispatch(SetToast(API.getErrorMessage(errorMessage), 'danger'));
        navigation.goBack();
        return null;
      }
    }, [referenceId, walletNumber, dispatch, api.payments, navigation]);

  const loadTransaction = useCallback(async () => {
    setLoading(true);
    let data: MappedTransactionDetails | null = null;

    if (txnType && isCardTransactionType(txnType)) {
      data = await getCardTxnDetails();
    } else if (txnType && isSawaRechargeTransaction(txnType)) {
      data = await getSawaTxnDetails();
    } else {
      data = await getTxnDetails();
    }
    setMappedData(data);
    setLoading(false);
  }, [getTxnDetails, getCardTxnDetails, getSawaTxnDetails, txnType]);

  useEffect(() => {
    loadTransaction();
  }, [loadTransaction]);

  return {
    mappedData,
    loading,
    loadTransaction,
    surveyType,
    musandSalaryDetails
  };
};

export default useTransactionDetailsController;

