import {useCallback, useEffect, useMemo, useState, useRef} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import API from 'src/api';
import TransactionsV2Api from 'src/v2/features/transactions/apis/transactions';
import {
  SectionListRequest,
  SectionListResponse,
} from 'src/v2/components/organisms/screenSectionList';
import {
  CellViewRenderData,
  TransactionHistoryRequest,
} from 'src/v2/features/transactions/apis/transactions.types';
import moment from 'moment';
import {Util} from 'urpay/utils/index';
import {dateFormatter, addDays, parseDateWithFormat} from 'src/util/dateUtil';
import {getUserWallets, getUserConsumerId} from 'urpay/redux/redux.selectors';
import remoteConfig from 'urpay/utils/remoteConfig';
import {
  CARD_PRODUCT_CODE_TO_NAME,
  BANK_CODE_TO_ICON,
  TRANSACTION_STATUS,
} from '../../constants/constants';
import {SetToast} from 'urpay/redux/redux.actions';
import {BeneficiaryUtils} from 'src/v2/features/transfers/features/beneficiaries/util/functions';
import {GetTransactionListData} from 'urpay/utils/FUNC/TransactionListData';
import {DEFAULT_TRANSACTION_LIMIT, FilterType} from './constants';
import {useTranslation} from 'react-i18next';

interface UseTransactionControllerProps {
  apiParams: Partial<TransactionHistoryRequest>;
  hasFilters: boolean;
  walletId?: string;
  enabledFilters?: FilterType[];
}

const getDateTitle = (dateKey: string): string => {
  const today = dateFormatter(new Date(), false);
  const yesterday = dateFormatter(addDays(new Date(), -1), false);

  if (dateKey === today) {
    return 'Today';
  } else if (dateKey === yesterday) {
    return 'Yesterday';
  }
  return dateKey;
};

const useTransactionController = ({
  apiParams,
  hasFilters,
  walletId,
  enabledFilters = [],
}: UseTransactionControllerProps) => {
  const dispatch = useDispatch();
  const userWallets = useSelector(getUserWallets);
  const consumerId = useSelector(getUserConsumerId);
  const {t} = useTranslation();
  const _walletId = walletId || userWallets?.[0]?.id;

  const [cardData, setCardData] = useState<any[]>([]);
  const [beneficiaryLocalData, setBeneficiaryLocalData] = useState<any[]>([]);
  const [beneficiaryInternationalData, setBeneficiaryInternationalData] =
    useState<any[]>([]);
  const [
    beneficiaryGlobalWalletData,
    setBeneficiaryWalletInternationalData,
  ] = useState<any[]>([]);
  const [version, setVersion] = useState<string>('');
  const [transactions, setTransactions] = useState<CellViewRenderData[]>([]);

  // Track if filter data has been fetched to prevent unnecessary refetches
  const filterDataFetchedRef = useRef<{
    cards: boolean;
    beneficiariesLocal: boolean;
    beneficiariesInternational: boolean;
    beneficiariesWalletInternational: boolean;
  }>({
    cards: false,
    beneficiariesLocal: false,
    beneficiariesInternational: false,
    beneficiariesWalletInternational: false,
  });

  const api = useMemo(() => {
    return {
      transactions: new TransactionsV2Api(
        API.validateResponse,
        API.callAPI.bind(API) as any,
        API.CONSTANTS as any
      ),
    };
  }, []);

  const defaultGroupingFunction = useCallback(
    (
      transactions: any[]
    ): Array<{title: string; data: CellViewRenderData[]}> => {
      if (!transactions || transactions.length === 0) {
        return [];
      }

      const dateGroups: {[key: string]: CellViewRenderData[]} = {};

      transactions.forEach((transaction) => {
        try {
          const transformed = GetTransactionListData(transaction, {
            GetTxnType: Util.Functions.GetTxnType,
            GetNameBgColor: Util.Functions.GetNameBgColor,
            MoneyFormat: Util.Functions.MoneyFormat,
            MccIcons: Util.Functions.MccIcons,
          }) as CellViewRenderData;

          let dateTime =
            transformed.transactionDateAndTime || transformed.dateTime;

          if (!dateTime && transaction.transactionDateAndTime) {
            dateTime = transaction.transactionDateAndTime;
            transformed.transactionDateAndTime = dateTime;
          }
          if (
            transaction.serviceType ===
            Util.Constants.SERVICE_PROVIDERS.GlobalWallet
          ) {
            transformed.subTitle = t('GLOBAL_WALLET_TRANSFER');
          }
          if (!dateTime || !moment(dateTime).isValid()) {
            return;
          }

          const dateKey = dateFormatter(dateTime, false);
          transformed.sortedDate = dateKey;
          transformed.transactionRequestType =
            transaction.transactionRequestType;

          if (transaction.badgeIconName) {
            transformed.badgeIconName = transaction.badgeIconName;
          }
          if (transaction.badgeCountryCode) {
            transformed.badgeCountryCode = transaction.badgeCountryCode;
          }

          if (!dateGroups[dateKey]) {
            dateGroups[dateKey] = [];
          }

          const cashbackValue =
            transaction.cashbackDetails?.cashbackAmount?.value;
          if (
            transaction.status === TRANSACTION_STATUS.INITIATED &&
            cashbackValue > 0
          ) {
            const rewardRow = GetTransactionListData(
              {
                ...transaction,
                transactionRequestType:
                  Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_CASHBACK,
                transactionType: Util.Constants.TRANSACTION_TYPES.CREDIT,
                amount: {
                  ...transaction.amount,
                  valueWithVatAndFee: cashbackValue,
                },
              },
              {
                GetTxnType: Util.Functions.GetTxnType,
                GetNameBgColor: Util.Functions.GetNameBgColor,
                MoneyFormat: Util.Functions.MoneyFormat,
                MccIcons: Util.Functions.MccIcons,
              }
            ) as CellViewRenderData;
            rewardRow.subTitle = t('transactions.cashback');
            rewardRow.transactionDateAndTime = dateTime;
            rewardRow.sortedDate = dateKey;
            rewardRow.transactionRequestType = transaction.transactionRequestType;
            rewardRow.isCashbackReward = true;
            rewardRow.cashbackReward = transaction.cashbackDetails.cashbackAmount;
            dateGroups[dateKey].push(rewardRow);
          }

          dateGroups[dateKey].push(transformed);
        } catch (err) {
          // Silently skip invalid transactions
          console.debug('Skipping invalid transaction:', err);
        }
      });

      return Object.keys(dateGroups)
        .sort((a, b) => {
          const dateA = parseDateWithFormat(a, 'DD.MM.YYYY');
          const dateB = parseDateWithFormat(b, 'DD.MM.YYYY');
          return dateB.diff(dateA);
        })
        .map((dateKey) => ({
          title: getDateTitle(dateKey),
          data: dateGroups[dateKey],
        }));
    },
    []
  );

  // Use the default grouping function directly

  /**
   * Fetch transactions data with pagination
   * Handles errors gracefully and returns empty data on failure
   */
  const fetchData = useCallback(
    async (
      request?: SectionListRequest
    ): Promise<SectionListResponse<CellViewRenderData>> => {
      if (!_walletId) {
        dispatch(SetToast('No wallet available', 'danger'));
        return {data: [], pagination: {total: 0, offset: 0}};
      }

      try {
        const offset = request?.pagination?.offset ?? 0;
        const limit = DEFAULT_TRANSACTION_LIMIT;

        const req: TransactionHistoryRequest = {
          walletNum: _walletId,
          offset,
          limit,
          ...apiParams,
        };

        const response = await api.transactions.transactionHistory(req);

        if (response.withError) {
          // Handle specific error codes
          if (response.errorCode === 'E430063') {
            // No transactions found - not an error, just empty result
            return {data: [], pagination: {total: 0, offset: 0}};
          }
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return {data: [], pagination: {total: 0, offset: 0}};
        }

        const fetchedTransactions = response.body?.transactions || [];
        const totalCount = response.body?.transactionsCount || 0;

        // Transform raw transactions to CellViewRenderData for consistency
        const transformedTransactions = fetchedTransactions
          .map((transaction: any) => {
            try {
              const transformed = GetTransactionListData(transaction, {
                GetTxnType: Util.Functions.GetTxnType,
                GetNameBgColor: Util.Functions.GetNameBgColor,
                MoneyFormat: Util.Functions.MoneyFormat,
                MccIcons: Util.Functions.MccIcons,
              }) as CellViewRenderData;

              transformed.transactionRequestType =
                transaction.transactionRequestType;

              if (transaction.badgeIconName) {
                transformed.badgeIconName = transaction.badgeIconName;
              }
              if (transaction.badgeCountryCode) {
                transformed.badgeCountryCode = transaction.badgeCountryCode;
              }
              transformed.data = transaction; // Store original transaction data for later use (e.g. in details screen)
              if (
                transaction.serviceType ===
                Util.Constants.SERVICE_PROVIDERS.GlobalWallet
              ) {
                transformed.subTitle = t('GLOBAL_WALLET_TRANSFER');
              }

              return transformed;
            } catch {
              return null;
            }
          })
          .filter(Boolean) as CellViewRenderData[];

        // Store transactions for strategy use (selection mode)
        // Accumulate on pagination, replace on first page/refresh
        setTransactions((prev) => {
          if (offset === 0) {
            // First page or refresh - replace all transactions
            return transformedTransactions;
          }
          // Pagination - append new transactions (avoid duplicates by id)
          const existingIds = new Set(prev.map((t) => t.id));
          const newTransactions = transformedTransactions.filter(
            (t) => !existingIds.has(t.id)
          );
          return [...prev, ...newTransactions];
        });

        return {
          data: fetchedTransactions as any,
          pagination: {
            total: totalCount,
            limit: limit,
            offset: offset + limit,
          },
        };
      } catch (err) {
        console.error('Failed to load transactions:', err);
        dispatch(SetToast('Failed to load transactions', 'danger'));
        return {data: [], pagination: {total: 0, offset: 0}};
      }
    },
    [_walletId, dispatch, api.transactions, apiParams]
  );

  /**
   * Fetch cards list for card filter
   * Returns empty array on error or if consumerId is missing
   */
  const fetchCardsForFilter = useCallback(async (): Promise<any[]> => {
    if (!consumerId) {
      return [];
    }

    try {
      const response = await api.transactions.getCardsListInquiry({
        consumerId,
      });

      if ((response as any)?.withError) {
        return [];
      }

      const cardDetailsList = response?.body?.cardDetailsList || [];

      return cardDetailsList.map((card: any) => {
        const productCode = card.cardProduct?.productCode;

        return {
          ...card,
          id:
            card.cardDetails?.responseCardIdentifier?.vPan ||
            `${productCode}_${Date.now()}`,
          // Add label for display in filter
          label:
            CARD_PRODUCT_CODE_TO_NAME[productCode] ||
            card.cardProduct?.description ||
            'Card',
        };
      });
    } catch (err) {
      console.error('Failed to fetch cards for filter:', err);
      return [];
    }
  }, [consumerId, api.transactions]);

  /**
   * Bank code to icon name mapping for beneficiary avatars
   */
  const getBankImageFromCode = useCallback(
    (code: string): string | undefined => {
      return BANK_CODE_TO_ICON[code];
    },
    []
  );

  /**
   * Beneficiary API request parameters by type
   * - LOCAL: Local bank beneficiaries
   * - INTERNATIONAL: International bank beneficiaries
   * - GLOBAL_WALLET: International wallet beneficiaries (GlobalWallet)
   */
  const getBeneficiaryApiParams = useCallback(
    (beneficiaryType: 'LOCAL' | 'INTERNATIONAL' | 'GLOBAL_WALLET') => {
      const baseParams = {
        limit: 20,
        offset: 0,
        status: ['ACTIVE'] as (
          | 'ACTIVE'
          | 'BLOCKED'
          | 'INACTIVE'
          | 'MOREINFONEEDED'
          | 'PENDING'
          | 'UNDERREVIEW'
        )[],
      };

      switch (beneficiaryType) {
        case 'LOCAL':
          return {
            ...baseParams,
            type: 'LOCAL' as const,
          };
        case 'INTERNATIONAL':
          return {
            ...baseParams,
            type: 'INTERNATIONAL' as const,
          };
        case 'GLOBAL_WALLET':
          return {
            ...baseParams,
            type: 'INTERNATIONAL' as const,
            isGlobalWallet: true,
            deliveryOptionList: ['DIRECT_TO_ACCT'],
          };
        default:
          return {
            ...baseParams,
            type: 'LOCAL' as const,
          };
      }
    },
    []
  );

  /**
   * Fetch beneficiaries list for beneficiary filter
   * Returns only ACTIVE beneficiaries with formatted data
   * @param beneficiaryType - 'LOCAL' | 'INTERNATIONAL' | 'GLOBAL_WALLET'
   */
  const fetchBeneficiariesByType = useCallback(
    async (
      beneficiaryType: 'LOCAL' | 'INTERNATIONAL' | 'GLOBAL_WALLET'
    ): Promise<any[]> => {
      if (!consumerId) {
        return [];
      }

      try {
        const apiParams = getBeneficiaryApiParams(beneficiaryType);
        const response =
          await API.API_Calls.Beneficiaries.getBeneficiaries(apiParams);

        if (response.withError) {
          return [];
        }

        const beneficiariesList = response.body?.beneficiariesList || [];
        return beneficiariesList
          .filter((ben: any) => ben.status === 'ACTIVE')
          .map((ben: any) => {
            const badgeIconName = BeneficiaryUtils.badgeIconName(
              ben,
              getBankImageFromCode
            );

            return {
              id: ben.beneficiaryId,
              name: ben.accountHolderName || ben.nickName || '',
              identifier: ben.iban || ben.accountNumber || '',
              avatar: {
                text: (ben.accountHolderName || ben.nickName || '').charAt(0),
                badgeIconName: badgeIconName,
                badgeCountryCode: ben.countryCode,
              },
            };
          });
      } catch (err) {
        console.error(
          `Failed to fetch ${beneficiaryType} beneficiaries for filter:`,
          err
        );
        return [];
      }
    },
    [consumerId, getBankImageFromCode, getBeneficiaryApiParams]
  );

  /**
   * Get fetchData function for beneficiaries (for pagination with ScreenWithSectionList)
   * Returns a function that takes SectionListRequest and returns SectionListResponse
   * @param beneficiaryType - 'LOCAL' | 'INTERNATIONAL' | 'GLOBAL_WALLET'
   */
  const getBeneficiaryFetchData = useCallback(
    (beneficiaryType: 'LOCAL' | 'INTERNATIONAL' | 'GLOBAL_WALLET') => {
      return async (
        request?: SectionListRequest
      ): Promise<SectionListResponse<any>> => {
        if (!consumerId) {
          return {data: [], pagination: {total: 0, offset: 0}};
        }

        try {
          const offset = request?.pagination?.offset ?? 0;
          const limit = 20;
          const baseApiParams = getBeneficiaryApiParams(beneficiaryType);

          const response = await API.API_Calls.Beneficiaries.getBeneficiaries({
            ...baseApiParams,
            offset,
            limit,
            // Add search if the API supports it for beneficiaries
            // search: request?.search,
          });

          if (response.withError) {
            return {data: [], pagination: {total: 0, offset: 0}};
          }

          const beneficiariesList = response.body?.beneficiariesList || [];
          const totalCount = response.body?.count || 0;

          const formattedBeneficiaries = beneficiariesList
            .filter((ben: any) => ben.status === 'ACTIVE')
            .map((ben: any) => {
              const badgeIconName = BeneficiaryUtils.badgeIconName(
                ben,
                getBankImageFromCode
              );

              return {
                id: ben.beneficiaryId,
                name: ben.accountHolderName || ben.nickName || '',
                identifier: ben.iban || ben.accountNumber || '',
                avatar: {
                  text: (ben.accountHolderName || ben.nickName || '').charAt(0),
                  badgeIconName: badgeIconName,
                  badgeCountryCode: ben.countryCode,
                },
              };
            });

          // Wrap in section format as expected by BeneficiaryFilterSheet
          return {
            data: [
              {
                data: formattedBeneficiaries,
                index: 0,
              },
            ],
            pagination: {
              total: totalCount,
              limit: limit,
              offset: offset + limit,
            },
          };
        } catch (err) {
          console.error(
            `Failed to fetch ${beneficiaryType} beneficiaries for filter:`,
            err
          );
          return {data: [], pagination: {total: 0, offset: 0}};
        }
      };
    },
    [consumerId, getBankImageFromCode, getBeneficiaryApiParams]
  );

  /**
   * Empty view props that change based on whether filters are active
   * Shows different message for "no results" vs "no transactions"
   */
  const emptyViewProps = useMemo(() => {
    return {
      iconName: hasFilters ? 'EssentialsSearch' : 'MingcuteBillLine',
      titleKey: hasFilters
        ? {key: 'neopTransactions.Result.Title'}
        : {key: 'neopTransactions.None.Title'},
      subTitleKey: hasFilters
        ? {key: 'neopTransactions.Result.Description'}
        : {key: 'neopTransactions.None.Description'},
    };
  }, [hasFilters]);

  // Fetch filter data (cards and beneficiaries) only when needed
  useEffect(() => {
    let mounted = true;

    const shouldFetchCards = enabledFilters.includes('CARD');
    const shouldFetchBeneficiariesLocal =
      enabledFilters.includes('BENEFICIARY_LOCAL');
    const shouldFetchBeneficiariesInternational = enabledFilters.includes(
      'BENEFICIARY_INTERNATIONAL'
    );
    const shouldFetchBeneficiariesWalletInternational = enabledFilters.includes(
      'BENEFICIARY_GLOBAL_WALLET'
    );

    // Clear data if no filters are needed
    if (
      !shouldFetchCards &&
      !shouldFetchBeneficiariesLocal &&
      !shouldFetchBeneficiariesInternational &&
      !shouldFetchBeneficiariesWalletInternational
    ) {
      setCardData([]);
      setBeneficiaryLocalData([]);
      setBeneficiaryInternationalData([]);
      setBeneficiaryWalletInternationalData([]);
      filterDataFetchedRef.current = {
        cards: false,
        beneficiariesLocal: false,
        beneficiariesInternational: false,
        beneficiariesWalletInternational: false,
      };
      return;
    }

    const load = async () => {
      try {
        const promises: Promise<any>[] = [];

        // Only fetch if needed and not already fetched
        if (shouldFetchCards && !filterDataFetchedRef.current.cards) {
          promises.push(fetchCardsForFilter());
        } else {
          promises.push(Promise.resolve(null));
        }

        if (
          shouldFetchBeneficiariesLocal &&
          !filterDataFetchedRef.current.beneficiariesLocal
        ) {
          promises.push(fetchBeneficiariesByType('LOCAL'));
        } else {
          promises.push(Promise.resolve(null));
        }

        if (
          shouldFetchBeneficiariesInternational &&
          !filterDataFetchedRef.current.beneficiariesInternational
        ) {
          promises.push(fetchBeneficiariesByType('INTERNATIONAL'));
        } else {
          promises.push(Promise.resolve(null));
        }

        if (
          shouldFetchBeneficiariesWalletInternational &&
          !filterDataFetchedRef.current.beneficiariesWalletInternational
        ) {
          promises.push(fetchBeneficiariesByType('GLOBAL_WALLET'));
        } else {
          promises.push(Promise.resolve(null));
        }

        const [
          cards,
          beneficiariesLocal,
          beneficiariesInternational,
          beneficiariesWalletInternational,
        ] = await Promise.all(promises);

        if (!mounted) {
          return;
        }

        if (shouldFetchCards && cards && cards.length > 0) {
          setCardData(cards);
          filterDataFetchedRef.current.cards = true;
        }

        if (
          shouldFetchBeneficiariesLocal &&
          beneficiariesLocal &&
          beneficiariesLocal.length > 0
        ) {
          setBeneficiaryLocalData(beneficiariesLocal);
          filterDataFetchedRef.current.beneficiariesLocal = true;
        }

        if (
          shouldFetchBeneficiariesInternational &&
          beneficiariesInternational &&
          beneficiariesInternational.length > 0
        ) {
          setBeneficiaryInternationalData(beneficiariesInternational);
          filterDataFetchedRef.current.beneficiariesInternational = true;
        }

        if (
          shouldFetchBeneficiariesWalletInternational &&
          beneficiariesWalletInternational &&
          beneficiariesWalletInternational.length > 0
        ) {
          setBeneficiaryWalletInternationalData(
            beneficiariesWalletInternational
          );
          filterDataFetchedRef.current.beneficiariesWalletInternational = true;
        }
      } catch (error) {
        if (!mounted) {
          return;
        }
        // On error, clear data and allow retry
        if (shouldFetchCards) {
          setCardData([]);
          filterDataFetchedRef.current.cards = false;
        }
        if (shouldFetchBeneficiariesLocal) {
          setBeneficiaryLocalData([]);
          filterDataFetchedRef.current.beneficiariesLocal = false;
        }
        if (shouldFetchBeneficiariesInternational) {
          setBeneficiaryInternationalData([]);
          filterDataFetchedRef.current.beneficiariesInternational = false;
        }
        if (shouldFetchBeneficiariesWalletInternational) {
          setBeneficiaryWalletInternationalData([]);
          filterDataFetchedRef.current.beneficiariesWalletInternational = false;
        }
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, [enabledFilters, fetchCardsForFilter, fetchBeneficiariesByType]);

  /**
   * Update version when API params change to trigger refresh
   * This ensures the list refreshes when filters change
   */
  useEffect(() => {
    setVersion(Date.now().toString());
  }, [apiParams]);

  return {
    fetchData,
    cardData,
    beneficiaryLocalData,
    beneficiaryInternationalData,
    beneficiaryGlobalWalletData,
    getBeneficiaryFetchData,
    groupingFunction: defaultGroupingFunction,
    emptyViewProps,
    version,
    transactions,
  };
};

export default useTransactionController;
