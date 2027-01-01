import { useMemo, useCallback, useState } from "react";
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
import { useNavigation } from "@react-navigation/native";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { useTheme } from "src/Theme/useTheme";
import type { ListViewRequest, ListViewResponse } from "src/v2/components/organisms/screenListView";
import { useLocalRechargeContext } from "../../features/localRecharge/context";
import languageUtil from "urpay/utils/languageUtil";
import { useInternationalRechargeContext } from "../../features/internationalRecharge/context";
import { INTERNATIONAL_SUFFIX, PROVIDERS, PROVIDERS_META } from "../../util/constants";
import TelecomUtils from "../../util/utils";
import React from "react";
import { View } from "react-native";
import { ICellViewProps } from "src/v2/components/molecules/cellView";

const useController = () => {
    const {AppStylesV2} = useTheme();
    const userWallets = useSelector(getUserWallets);
    const dispatch = useDispatch();
    const { t, i18n } = useTranslation();
    const context = useLocalRechargeContext();
    const intlContext = useInternationalRechargeContext();
    const [loadingDetails, setLoadingDetails] = useState(false);
    const navigation = useNavigation();

    const getNameAndIcon = useCallback((transactionType: string, providerCode?: string, providerLogo?: string,providerName?: string) => {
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
                text: providerName || ''
            };
        }

        // For HOI transactions, use provider logo if available
        if (providerLogo) {
            return {
                iconName: providerLogo,
                backgroundColor: AppStylesV2.background_accent,
                size: 'small' as const,
                fill: AppStylesV2.light,
                text: providerName || ''
            };
        }

        // Default fallback
        return {
            iconName: 'phoneOutlined#revamp',
            backgroundColor: AppStylesV2.background_positive,
            size: 'small' as const,
            fill: AppStylesV2.light,
            text: providerName || ''
        };
    }, [AppStylesV2]);

   

    const fetchData = useCallback(async (request?: ListViewRequest): Promise<ListViewResponse<ICellViewProps>> => {
        if (!userWallets?.[0]?.id) {
            return { data: [], pagination: null };
        }

        const limit = 20;
        const offset = request?.pagination?.offset || 0;

        try {
            const response = await API.API_Calls.HoiV2.getTelecomTransactionsList({
                limit,
                offset,
                walletNumber: userWallets[0].id,
            } as any);
            
            if (response.withError) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return { data: [], pagination: null };
            }
            
            const transactions = response.body?.telecomRechargeTransactions || [];
            
            const mappedData: ICellViewProps[] = transactions.map((transaction: TransactionItemType) => {
                const avatar = getNameAndIcon(
                    transaction.transactionRequestType,
                    transaction.providerCode,
                    transaction.providerLogo,
                    transaction.providerName
                );

                return {
                    id: transaction.tagPage || `${transaction.productCode}-${transaction.transactionDate}`,
                    avatar,
                    title: transaction.productName || '',
                    subtitle: Util.Functions.DateTimeFormat(
                        transaction.transactionDate,
                        false,
                        false,
                        i18n.language as 'en' | 'ar',
                        true
                    ),

                    onPress: (id,item) => {
                        onPressItem(transaction);
                    },
                    button: {
                        id: `${transaction.productCode}-${transaction.transactionDate}`,
                        label: { key: 'Reorder.Button' },
                        type: 'text_action',
                        onPress: (id,item) => {
                            onPressReorder(transaction);
                        },
                    },
                
                   
                    item: transaction,
                };
            });

            return {
                data: mappedData,
                pagination: transactions.length >= limit ? {
                    offset: offset + transactions.length,
                    hasMore: transactions.length === limit,
                } : undefined,
            };
        } catch (e: any) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            return { data: [], pagination: null };
        }
    }, [userWallets, dispatch, getNameAndIcon, i18n.language]);

    const getDetailsWithCheck = useCallback(async (transaction: TransactionItemType) => {
        const isHoi = transaction.transactionRequestType === Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_HOI;
        
        if (isHoi) {
            return null;
        }

        setLoadingDetails(true);
        try {
            const details = await TelecomUtils.GetTransactionDetails({
                productCode: transaction.productCode,
                transactionRequestType: transaction.transactionRequestType,
                value: transaction.amount,
            });
            setLoadingDetails(false);

            if (details?.withError) {
                return null;
            }
            return details;
        } catch (e) {
            setLoadingDetails(false);
            return null;
        }
    }, []);

    const onPressItem = useCallback(async (transaction: TransactionItemType) => {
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
                providerLogos: [{x: transaction.providerLogo || ''}],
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

        // Navigate without params - confirmation screen will read from context
        (navigation as any).navigate(PrivateRoutes.TELECOM.LOCAL.CONFIRMATION);
    }, [navigation, dispatch, t, getDetailsWithCheck, context]);

    return {
        fetchData,
        onPressItem,
        onPressReorder,
    };
};

export default useController;

