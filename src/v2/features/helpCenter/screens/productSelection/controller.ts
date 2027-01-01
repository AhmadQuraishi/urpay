import { useState, useCallback, useEffect, useMemo } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { SetToast } from 'urpay/redux/redux.actions';
import API from 'src/api';
import { HELP_CENTER_ROUTES } from '../../routes/constants';
import Clipboard from '@react-native-clipboard/clipboard';
import { getImageFullPath, getImagePathForType, getProductImageFullPath } from 'src/v2/features/marketplace/digital/util';
import { MediaGalleryEntryRole } from 'src/v2/features/marketplace/api/marketplace.types';

export interface ProductItem {
    id: string;
    name: string;
    price: number;
    currency: string;
    image: string;
    backgroundColor?: string;
    voucherCode?: string;
    sku: string;
    quantity: number;
}

interface SelectedTransaction {
    id: string;
    referenceId?: string;
    transactionRequestType: string;
    externalTransactionId?: string;
}

type ProductSelectionParams = {
    selectedTransaction: SelectedTransaction;
    nextScreen?: string;
    classificationCode?: string;
    formConfig?: any;
};

// Fallback colors for product cards when API doesn't provide one
// const FALLBACK_COLORS = [
//     '#5856D6',
//     '#FF3B30',
//     '#FF9500',
//     '#34C759',
//     '#007AFF',
//     '#AF52DE',
// ];

const useController = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const navigation = useNavigation<any>();
    const route = useRoute<RouteProp<Record<string, ProductSelectionParams>, string>>();

    const { selectedTransaction, classificationCode, formConfig } = route.params || {};

    const [products, setProducts] = useState<ProductItem[]>([]);
    const [selectedProductIds, setSelectedProductIds] = useState<Set<string>>(new Set());

    const fetchOrderProducts = useCallback(async () => {
        console.log('Fetching products for transaction: 123123', selectedTransaction);
        if (!selectedTransaction?.externalTransactionId) {

            return {
                data: [],
            };
        }

        try {


            const response = await API.API_Calls.Store.getDMPOrderHistoryDetail({
                incrementId: Number(selectedTransaction.externalTransactionId),
            });

            if (response.withError || !response.body) {
                (dispatch as any)(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }

            const orderItems = response.body?.items || [];
            const transformedProducts: ProductItem[] = orderItems.map((item: any, index: number) => {
                const image = getProductImageFullPath(item.image_url)
                return {
                    id: String(item.product_id || index),
                    name: item.name || '',
                    price: item.price || item.original_price || 0,
                    currency: 'SAR',
                    image: image,
                    voucherCode: item?.voucher_details?.voucher_code ||
                    item?.vouchers_items?.[0]?.voucher_code,
                    sku: item.sku || '',
                    quantity: item.qty_ordered || 1,
                }
            });


            setProducts(transformedProducts);

            return {
                data: transformedProducts,
                pagination: undefined,
            }
        } catch (err: any) {
            console.error('Error fetching order products:', err);
            (dispatch as any)(SetToast(API.getErrorMessage(err?.errorCode), 'danger'));
            return {
                data: [],
                // pagination: { page: 0, pageSize: 20, count: 20,total:20 },
            };
        }
    }, [selectedTransaction, dispatch]);



    const handleProductSelect = useCallback((productId: string) => {
        setSelectedProductIds((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(productId)) {
                newSet.delete(productId);
            } else {
                newSet.add(productId);
            }
            return newSet;
        });
    }, []);

    const handleCopyCode = useCallback((code: string) => {
        Clipboard.setString(code);
        (dispatch as any)(SetToast(t('general.copied'), 'success'));
    }, [dispatch, t]);

    const selectedProducts = useMemo(() => {
        return products.filter((product) => selectedProductIds.has(product.id));
    }, [products, selectedProductIds]);

    const isNextDisabled = useMemo(() => {
        return selectedProductIds.size === 0;
    }, [selectedProductIds]);

    const handleNext = useCallback(() => {
        if (selectedProducts.length === 0) {
            return;
        }

        navigation.navigate(HELP_CENTER_ROUTES.createTicket, {
            classificationCode,
            formConfig,
            selectedTransaction,
            selectedProducts: selectedProducts.map((p) => ({
                id: p.id,
                name: p.name,
                price: p.price,
                sku: p.sku,
                voucherCode: p.voucherCode,
            })),
        });
    }, [navigation, classificationCode, formConfig, selectedTransaction, selectedProducts]);

    const isProductSelected = useCallback((productId: string) => {
        return selectedProductIds.has(productId);
    }, [selectedProductIds]);

    return {
        products,
        selectedProductIds,
        isNextDisabled,
        handleProductSelect,
        handleCopyCode,
        handleNext,
        isProductSelected,
        fetchOrderProducts,
    };
};

export default useController;
