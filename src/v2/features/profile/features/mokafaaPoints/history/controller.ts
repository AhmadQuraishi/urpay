import { useCallback, useMemo } from 'react';
import { useSelector } from 'react-redux';
import API from 'urpay/api';
import { Util } from 'urpay/utils/index';
import { getUserWallets } from 'urpay/redux/redux.selectors';
import { useNavigation } from '@react-navigation/core';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useTheme } from 'src/Theme/useTheme';
import { dateFormatter, addDays, parseDateWithFormat } from 'src/util/dateUtil';
import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import {
    SectionListRequest,
    SectionListResponse,
} from 'src/v2/components/organisms/screenSectionList';
import { useTranslation } from 'react-i18next';

interface TransactionData extends ICellViewProps {
    transactionRequestType?: string;
    transactionDateAndTime?: string;
    sortedDate?: string;
}

const getDateTitle = (dateKey: string, todayLabel: string): string => {
    const today = dateFormatter(new Date(), false);
    const yesterday = dateFormatter(addDays(new Date(), -1), false);

    if (dateKey === today) {
        return todayLabel;
    } else if (dateKey === yesterday) {
        return 'Yesterday';
    }
    return dateKey;
};

const useMokafaaHistoryController = () => {
    const { t } = useTranslation();
    const userWallet = useSelector(getUserWallets)[0];
    const navigation = useNavigation<any>();
    const { AppStylesV2 } = useTheme();

    const formatDate = useCallback((isoDateString: string): string => {
        if (!isoDateString) {
            return '--';
        }
        const date = new Date(isoDateString);
        if (isNaN(date.getTime())) {
            return '--';
        }
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}.${month}.${year}`;
    }, []);

    const groupingFunction = useCallback(
        (transactions: any[]): Array<{ title: string; data: TransactionData[] }> => {
            if (!transactions || transactions.length === 0) {
                return [];
            }

            const dateGroups: { [key: string]: TransactionData[] } = {};

            transactions.forEach((txn: any) => {
                try {
                    const dateTime = txn?.transactionDateAndTime;
                    if (!dateTime) {
                        return;
                    }

                    const dateKey = formatDate(dateTime);

                    const transformed: TransactionData = {
                        id: txn?.id?.toString(),
                        title: { key: "neopProfile.Mokafaa.Title" },
                        subtitle: { key: "general.transactionRequestType.CIN_LOYALTY" },
                        amount: txn?.amount.value?.toLocaleString() || txn?.amount?.toLocaleString() || '0',
                        amountColor: AppStylesV2.content_positive,
                        currency: txn?.currency || 'SAR',
                        status: formatDate(txn?.transactionDateAndTime),
                        statusColor: AppStylesV2.content_inverted,
                        avatar: {
                            iconName: 'trophy#revamp',
                            backgroundColor: AppStylesV2.secondary_yellow,
                            size: 'small',
                            fill: AppStylesV2.light,
                        },
                        transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY,
                        transactionDateAndTime: dateTime,
                        sortedDate: dateKey,
                    };

                    if (!dateGroups[dateKey]) {
                        dateGroups[dateKey] = [];
                    }
                    dateGroups[dateKey].push(transformed);
                } catch (err) {
                    console.error('Error transforming transaction:', err);
                }
            });

            const todayLabel = t('general.today') || 'Today';

            return Object.keys(dateGroups)
                .sort((a, b) => {
                    const dateA = parseDateWithFormat(a, 'DD.MM.YYYY');
                    const dateB = parseDateWithFormat(b, 'DD.MM.YYYY');
                    return dateB.diff(dateA);
                })
                .map((dateKey) => ({
                    title: getDateTitle(dateKey, todayLabel),
                    data: dateGroups[dateKey],
                }));
        },
        [formatDate, AppStylesV2, t]
    );

    const fetchData = useCallback(
        async (
            request?: SectionListRequest
        ): Promise<SectionListResponse<TransactionData>> => {
            if (!userWallet?.id) {
                return { data: [], pagination: { total: 0, offset: 0 } };
            }

            try {
                const offset = request?.pagination?.offset ?? 0;
                const limit = 20;

                const response = await API.API_Calls.Transfers.transactionHistory({
                    walletNum: userWallet.id,
                    offset: offset,
                    limit: limit,
                    transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY,
                });

                const transactions = response.body?.transactions || [];
                const totalCount = response.body?.transactionsCount || 0;

                return {
                    data: transactions as any,
                    pagination: {
                        total: totalCount,
                        limit: limit,
                        offset: offset + limit,
                    },
                };
            } catch (err) {
                console.error('Mokafaa history fetch error:', err);
                return { data: [], pagination: { total: 0, offset: 0 } };
            }
        },
        [userWallet?.id]
    );



    const emptyViewProps = useMemo(() => {
        return {
            iconName: 'MingcuteBillLine',
            titleKey: { key: 'neopProfile.History.Empty.Title' },
            subTitleKey: { key: 'neopProfile.History.Empty.Description' },
        };
    }, []);

    return {
        fetchData,
        groupingFunction,
        emptyViewProps,
    };
};

export default useMokafaaHistoryController;
