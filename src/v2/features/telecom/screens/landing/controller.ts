import { AppStylesV2 } from "src/AppV2.style";
import { ICellViewProps } from "src/v2/components/molecules/cellView";
import { useTheme } from "src/Theme/useTheme";
import { useEffect, useState, useMemo, useCallback } from "react";
import { useSelector } from "react-redux";
import { getUserWallets } from "urpay/redux/redux.selectors";
import API from "urpay/api";
import { useDispatch } from "react-redux";
import { SetToast } from "urpay/redux/redux.actions";
import { IOrderHistoryCellProps } from "../../components/orderHistoryCell";
import type { TransactionItemType } from "src/features/telecom/api/hoi.types";
import type { SawaProviderType, SawaProductType } from "src/features/telecom/api/sawaRecharge.types";
import { Util } from "src/util";
import { useTranslation } from "react-i18next";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import TelecomUtils from "../../util/utils";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { useLocalRechargeContext } from "../../features/localRecharge/context";
import { useInternationalRechargeContext } from "../../features/internationalRecharge/context";
import { INTERNATIONAL_SUFFIX, PROVIDERS, PROVIDERS_META } from "../../util/constants";
import { View } from "react-native";

const useController = () => {
    const { AppStylesV2 } = useTheme();
    const userWallets = useSelector(getUserWallets);
    const dispatch = useDispatch();
    const { t, i18n } = useTranslation();
    const context = useLocalRechargeContext();
    const intlContext = useInternationalRechargeContext();
    const [orderHistory, setOrderHistory] = useState<TransactionItemType[]>([]);
    const [loading, setLoading] = useState(false);
    const navigation = useNavigation();
    const [loadingDetails, setLoadingDetails] = useState<string | null>(null);

    // Extract resetFlow functions to avoid infinite loop in useFocusEffect
    const { resetFlow: resetLocalFlow } = context;
    const { resetFlow: resetIntlFlow } = intlContext;

    useFocusEffect(
        useCallback(() => {
            resetLocalFlow();
            resetIntlFlow();
        }, [resetLocalFlow, resetIntlFlow])
    );
    const telecomServices: ICellViewProps[] = [
        {
            id: '1',
            title: { key: 'neopC&P.BillDDP.Option1' },
            avatar: {
                iconName: 'mapOfSaudi#revamp',
                fill: AppStylesV2.light,
                backgroundColor: AppStylesV2.background_positive,
                size: 'small',
            },
            onPress: (id: string, item: any) => {
                (navigation as any).navigate(PrivateRoutes.TELECOM.LOCAL.PROVIDERS);

            }
        },
        {
            id: '2',
            title: { key: 'neopC&P.TelecomS.Option2' },
            avatar: {
                iconName: 'worldOutlined#revamp',
                fill: AppStylesV2.light,
                backgroundColor: AppStylesV2.background_accent,
                size: 'small',
            },
            onPress: (id: string, item: any) => {
                (navigation as any).navigate(PrivateRoutes.TELECOM.INTL_V2.PHONE_NUMBER, { screenNameSuffix: INTERNATIONAL_SUFFIX });
            }
        }
    ]

    const getOrderHistory = async () => {
        if (!userWallets?.[0]?.id) return;

        setLoading(true);
        try {
            const response = await API.API_Calls.HoiV2.getTelecomTransactionsList({
                limit: 5,
                offset: 0,
                walletNumber: userWallets[0].id,
            } as any);

            if (response.withError) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }

            setOrderHistory(response.body?.telecomRechargeTransactions || []);
        } catch (e: any) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getOrderHistory();
    }, [userWallets?.[0]?.id]);

    const getNameAndIcon = (transactionType: string, providerCode?: string, providerLogo?: string, providerName?: string) => {
        const mapping = {
            [Util.Constants.TRANSACTION_REQUEST_TYPES.SAWA_RECHARGE]: PROVIDERS.STC,
            [Util.Constants.TRANSACTION_REQUEST_TYPES.ZAIN_RECHARGE]: PROVIDERS.ZAIN,
            [Util.Constants.TRANSACTION_REQUEST_TYPES.MOBILY_RECHARGE]: PROVIDERS.MOBILY,
        };
        const providerId = mapping[transactionType];
        const providerMeta = providerId ? PROVIDERS_META[providerId] : null;

        if (providerMeta) {
            return {
                iconName: providerMeta.icon.name,
                backgroundColor: providerMeta.icon.bgColor,
                size: 'small' as const,
                fill: AppStylesV2.light,
            };
        }

        // For HOI transactions, use provider logo if available
        if (providerLogo) {
            return {
                iconName: providerLogo,
                text: providerName,
                backgroundColor: AppStylesV2.background_accent,
                size: 'small' as const,
            };
        }

        // Default fallback
        return {
            iconName: providerLogo,
            backgroundColor: AppStylesV2.background_positive,
            text: providerName,
            size: 'small' as const,
            fill: AppStylesV2.background_light,
        };
    };

   
   


    const getDetailsWithCheck = useCallback(async (transaction: TransactionItemType) => {
        const isHoi = transaction.transactionRequestType === Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_HOI;

        if (isHoi) {
            return null;
        }

        setLoadingDetails(transaction.tagPage || transaction.productCode);
        try {
            const details = await TelecomUtils.GetTransactionDetails({
                productCode: transaction.productCode,
                transactionRequestType: transaction.transactionRequestType,
                value: transaction.amount,
            });
            setLoadingDetails(null);

            if (details?.withError) {
                return null;
            }
            return details;
        } catch (e) {
            setLoadingDetails(null);
            return null;
        }
    }, []);

    const onPressDetails = useCallback(async (transaction: TransactionItemType) => {
        const isHoi = transaction.transactionRequestType === Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_HOI;
        const details = await getDetailsWithCheck(transaction);

        if (details === null && !isHoi) {
            return;
        }



        (navigation as any).navigate(PrivateRoutes.TELECOM.TRANSACTION_DETAILS, {
            transaction: transaction,
            isHoi,
            ...(!isHoi && details
                ? {
                    icon: PROVIDERS_META[String(details.provider?.id)]?.iconEntry || {},
                    transactionDetails: details,
                }
                : null),
        });
    }, [navigation, getDetailsWithCheck]);

    const onPressReorder = useCallback(async (transaction: TransactionItemType) => {
        if (!transaction.productValid) {
            dispatch(SetToast(t('Telecom.Reorder.ErrorMsg'), 'danger'));
            return;
        }

        const isHoi = transaction.transactionRequestType === Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_HOI;

        if (isHoi) {
            // Set context values for international reorder
            intlContext.setCountry({
                label: '',
                value: transaction.countryCode,
                mobileMinLength: 0,
                mobileMaxLength: 15,
                prefix: '',
                countryCode: transaction.countryCode,
            });
            intlContext.setMobileNumber(transaction.beneficiaryMobile);
            intlContext.setProvider({
                providerName: transaction.providerName,
                providerCode: transaction.providerCode,
                providerLogos: [{ x: transaction.providerLogo || '' }],
                countryCode: transaction.countryCode,
            });
            intlContext.setProduct({
                productName: transaction.productName,
                productValue: transaction.amount,
                productCode: transaction.productCode,
                productDescription: '',
                productType: '',
                productValidity: 0,
                receiveValue: 0, // Will be fetched in confirmation
                receiveCurrency: '',
                benefits: [],
            });
            intlContext.setIsReorder(true);

            // Navigate to V2 confirmation screen
            (navigation as any).navigate(PrivateRoutes.TELECOM.INTL_V2.CONFIRMATION, { screenNameSuffix: INTERNATIONAL_SUFFIX });
            return;
        }

        const details = await getDetailsWithCheck(transaction);
        const amountObj = {
            value: transaction.amount,
            currency: transaction.currency || 'SAR',
        };

        if (details === null && !isHoi) {
            return;
        }

        // Map provider from transactionDetails to SawaProviderType
        const provider: SawaProviderType | null = details?.provider ? {
            id: Number(details.provider.id),
            providerNameEn: details.provider.providerNameEn,
            providerNameAr: details.provider.providerNameAr,
            companyLogoUrl: details.provider.companyLogoUrl || '',
            companyType: details.provider.companyType || '',
            isActive: details.provider.isActive,
        } : null;

        // Map product from transactionDetails to SawaProductType
        const product: SawaProductType | null = details?.product ? {
            id: details.product.id,
            type: details.product.type,
            productNameEn: details.product.productNameEn,
            productNameAr: details.product.productNameAr,
            barcode: details.product.barcode,
            priceWithoutVat: details.product.priceWithoutVat,
            priceWithVat: details.product.priceWithVat,
            providerId: details.product.providerId,
            providerNameEn: details.product.providerNameEn,
            catalogId: details.product.catalogId,
            catalogNameEn: details.product.catalogNameEn,
            catalogNameAr: details.product.catalogNameAr,
            productCode: details.product.productCode,
            transactionRequestType: details.product.transactionRequestType,
            isActive: details.product.isActive,
            validityEn: details.product.validityEn,
            validityAr: details.product.validityAr,
            descriptionAr: '',
            descriptionEn: '',
        } : null;

        // Prepare executeData
        const executeData = { TotalTransactionAmount: amountObj };

        // Set context values
        if (provider) {
            context.setProvider(provider);
        }
        if (product) {
            context.setProduct(product);
        }
        context.setMobileNumber(transaction.beneficiaryMobile);
        context.setRechargerName(null);
        context.setExecuteData(executeData);
        context.setIsEditMode(true);

        // Navigate without params - confirmation screen will read from context
        (navigation as any).navigate(PrivateRoutes.TELECOM.LOCAL.CONFIRMATION);
    }, [navigation, dispatch, t, getDetailsWithCheck, context]);

    return {
        orderHistory,
        data: telecomServices,
        loading,
        onPressDetails,
        onPressReorder,
        navigation,
        getNameAndIcon,
    }
}

export default useController;