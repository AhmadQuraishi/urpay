import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import API from 'src/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserWallets } from 'urpay/redux/redux.selectors';
import { getPackagesList, getAddOnsList, validatePurchase, validateAddOns } from '../../api';
import { ESimPackageType } from '../../types';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

interface PackageSelectorParams {
    isGlobal?: boolean;
    countryCode?: string;
    regionCode?: string;
    countryName?: string; // Display only
    screenTitle?: string;
    isRecharge?: boolean;
    transactionReferenceId?: string;
    packageCode?: string; // For AddOns/Recharge
    orderId?: string; // For AddOns/Recharge
}

export const useController = () => {
    const dispatch = useDispatch();
    const navigation = useNavigation<any>();
    const route = useRoute<RouteProp<{ params: PackageSelectorParams }, 'params'>>();
    const { 
        isGlobal, 
        countryCode, 
        regionCode, 
        countryName, 
        screenTitle,
        isRecharge,
        transactionReferenceId,
        packageCode,
        orderId
    } = route.params || {};

    const userWallets = useSelector(getUserWallets);
    const walletNumber = userWallets[0]?.id;

    const [selectedPackage, setSelectedPackage] = useState<ESimPackageType | null>(null);
    const [isCountriesBottomSheetVisible, setIsCountriesBottomSheetVisible] = useState(false);
    const [selectedPackageForCountries, setSelectedPackageForCountries] = useState<ESimPackageType | null>(null);
    const [isValidating, setIsValidating] = useState(false);

    const fetchData = useCallback(async (request?: any): Promise<any> => {
        try {
            const page = request?.pagination?.page || 1;
            const pageSize = 20;
            const params: any = {
                page: page,
                pageSize: pageSize,
                sortBy: 'PackagePrice',
            };

            let response;

            if (isRecharge) {
                 if (!packageCode || !orderId) {
                     console.warn('Missing packageCode or orderId for recharge flow');
                     return { data: [], pagination: null };
                 }
                 response = await getAddOnsList({
                     packageCode,
                     orderId,
                     page, 
                     pageSize
                 });
            } else {
                if (isGlobal) {
                    params.packageCategory = 'global';
                } else if (countryCode) {
                    params.countryCode = countryCode;
                } else if (regionCode) {
                    params.regionCode = regionCode;
                }
                response = await getPackagesList(params);
            }
            
            if (!response.withError && response.body?.data?.items) {
                 const items = response.body.data.items;
                 const hasMore = items.length >= pageSize; // Check if we might have more data
                 
                 return {
                    data: items,
                    pagination: hasMore ? {
                        page: page + 1
                    } : null
                };
            }
             return { data: [], pagination: null };
        } catch (error) {
            console.error('Error fetching packages:', error);
            return { data: [], pagination: null };
        }
    }, [isGlobal, countryCode, regionCode, isRecharge, packageCode, orderId]);

    const handlePackageSelect = useCallback((pkg: ESimPackageType) => {
        setSelectedPackage(pkg);
    }, []);

    const handleOpenCountriesBottomSheet = useCallback((pkg: ESimPackageType) => {
        setSelectedPackageForCountries(pkg);
        setIsCountriesBottomSheetVisible(true);
    }, []);

    const handleCloseCountriesBottomSheet = useCallback(() => {
        setIsCountriesBottomSheetVisible(false);
    }, []);

    const handleNextPress = useCallback(async () => {
        if (!selectedPackage) return;
        
        if (!walletNumber) {
            dispatch(SetToast('Wallet info missing', 'danger'));
            return;
        }

        setIsValidating(true);

        try {
            let response;
            const amount = {
                currency: 'SAR',
                value: selectedPackage.packagePrice,
            };

            if (isRecharge && orderId) {
                // For add-ons, we use validateAddOns
                response = await validateAddOns({
                    amount,
                    walletNumber,
                });
            } else {
                // For new purchase, we use validatePurchase
                response = await validatePurchase({
                    amount,
                    walletNumber,
                });
            }

            if (response.withError) {
                throw response;
            }

            const debitAmount = response.body?.debitAmount?.value || selectedPackage.packagePrice;

                navigation.navigate(PrivateRoutes.ESIM2.CONFIRMATION, {
                    packageDetails: selectedPackage,
                    isRecharge,
                    transactionReferenceId,
                    packageCode,
                    orderId,
                    countryCode: countryCode, 
                    regionCode: regionCode,
                    debitAmount: debitAmount,
                });

        } catch (error: any) {
             if (error.errorCode === API.CONSTANTS.ERRORS.INSUFFICIENT_BALANCE) {
                // Handle Insufficient Balance by navigating to Confirmation anyway
                // The Confirmation screen footer will handle the modal based on amount vs balance
                const fee = error?.body?.fees?.[0] || {};
                // Calculate total debit amount from fees if available, or fall back
                const totalDebit = (fee?.feeAmount?.value || 0) + (fee?.vatAmount?.value || 0) || selectedPackage.packagePrice;

                 navigation.navigate(PrivateRoutes.ESIM2.CONFIRMATION, {
                    packageDetails: selectedPackage,
                    isRecharge,
                    transactionReferenceId,
                    packageCode,
                    orderId,
                    countryCode: countryCode, 
                    regionCode: regionCode,
                    debitAmount: totalDebit,
                });
            } else {
                console.error('Validation error:', error);
                const errorMessage = API.getErrorMessage(error?.errorCode, error);
                dispatch(SetToast(errorMessage, 'danger'));
            }
        } finally {
            setIsValidating(false);
        }
    }, [navigation, selectedPackage, isRecharge, transactionReferenceId, packageCode, orderId, isGlobal, countryCode, regionCode, walletNumber, dispatch]);
    
    const countriesList = selectedPackageForCountries ? 
        (selectedPackageForCountries.countryCode || []).map((code, index) => ({
            code,
            name: selectedPackageForCountries.countryName?.[index] || code,
        })) : [];

    return {
        selectedPackage,
        headerInfo: {
            title: screenTitle || (isGlobal ? 'Global' : countryName || regionCode || ''),
            isGlobal,
            countryCode,
            regionCode
        },
        fetchData,
        handlePackageSelect,
        handleNextPress,
        isCountriesBottomSheetVisible,
        handleOpenCountriesBottomSheet,
        handleCloseCountriesBottomSheet,
        countriesList,
        packageName: selectedPackageForCountries?.packageName || '',
        isValidating,
    };
};

export default useController;
