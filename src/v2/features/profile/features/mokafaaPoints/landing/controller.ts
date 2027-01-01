import { useEffect, useState, useCallback } from "react";
import { ICellViewProps } from "src/v2/components/molecules/cellView";
import useMokafaaData from "src/v2/hooks/useMokafaaData";
import { useSelector } from "react-redux";
import { getUserWallets } from "urpay/redux/redux.selectors";
import API from "urpay/api";
import { Util } from "urpay/utils/index";
import { useNavigation } from "@react-navigation/core";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { useTheme } from "src/Theme/useTheme";

const useMokafaaPointsLandingController = () => {
    const { balance, conversionRate } = useMokafaaData();
    const userWallet = useSelector(getUserWallets)[0];
    const navigation = useNavigation<any>();
    const { AppStylesV2 } = useTheme();
    const [transactions, setTransactions] = useState<ICellViewProps[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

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

    const fetchMokafaaTransactions = useCallback(async () => {
        try {
            setLoading(true);
            const response = await API.API_Calls.Transfers.transactionHistory({
                walletNum: userWallet?.id,
                offset: 0,
                limit: 3,
                transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY,
            });

            const mappedData: ICellViewProps[] = (response.body?.transactions ?? []).map((txn: any) => ({
                id: txn?.id?.toString(),
                title: { key: "neopProfile.Mokafaa.Title" },
                subtitle: { key: "general.transactionRequestType.CIN_LOYALTY" },
                amount: txn?.amount.value?.toLocaleString() || txn?.amount?.toLocaleString() || '0',
                amountColor: AppStylesV2.content_positive,
                currency: txn?.currency || 'SAR',
                status: formatDate(txn?.transactionDateAndTime),
                statusColor: AppStylesV2.content_paragraph,
                avatar: {
                    iconName: 'trophy#revamp',
                    backgroundColor: AppStylesV2.secondary_yellow,
                    fill: AppStylesV2.content_inverted,
                    size: 'small',
                },
                // status: { key: 'Completed.Status' },
                item: {
                    ...txn,
                    transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY,
                },
            }));

            setTransactions(mappedData);
        } catch (e) {
            console.log('Error fetching Mokafaa transactions:', e);
        } finally {
            setLoading(false);
        }
    }, [userWallet?.id, formatDate, AppStylesV2]);



    const onRedeemPress = useCallback(() => {
        navigation.navigate(PrivateRoutes.TOPUP.TOPUP, {
            screen: PrivateRoutes.TOPUP.LOYALTY.AMOUNT,
        });
    }, [navigation]);

    useEffect(() => {
        if (userWallet?.id) {
            fetchMokafaaTransactions();
        }
    }, [fetchMokafaaTransactions, userWallet?.id]);

    return {
        balance,
        conversionRate,
        transactions,
        loading,
        onRedeemPress,
        AppStylesV2,
        userWallet,
    };
};

export default useMokafaaPointsLandingController;