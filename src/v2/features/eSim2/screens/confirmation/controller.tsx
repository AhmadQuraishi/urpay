import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { ESimPackageType, ESimNetworkType } from '../../types';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useSelector } from 'react-redux';
import { SetToast } from 'src/redux/redux.actions';
import { useDispatch } from 'react-redux';
import { getNetworksList } from '../../api';
import { getPackageDisplayName } from '../../utils';
import { useTranslation } from 'react-i18next';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';


type ESimConfirmationParams = {
    packageDetails: ESimPackageType;
    // Add-ons/Recharge params
    isRecharge?: boolean;
    orderId?: string;
    transactionReferenceId?: string;
    countryCode?: string; // Fallback context
    regionCode?: string; // Fallback context
    debitAmount?: number; // Pre-validated amount (includes fees/VAT)
};

export const useController = () => {
    const { t } = useTranslation();
    const viewStyle = useStyle(styles);
    const navigation = useNavigation<any>();
    const route = useRoute<RouteProp<{ params: ESimConfirmationParams }, 'params'>>();
    const dispatch = useDispatch();
    const userWallets = useSelector((state: any) => state?.UserWallets || []);
    const walletNumber = userWallets[0]?.id;

    const {
        packageDetails,
        isRecharge,
        orderId,
        transactionReferenceId,
        countryCode: initialCountryCode,
        regionCode: initialRegionCode,
        debitAmount
    } = route.params || {};

    const [isValidating, setIsValidating] = useState(false);

    // Bottom sheet state
    const [isNetworkBottomSheetVisible, setIsNetworkBottomSheetVisible] = useState(false);
    const [isCountriesBottomSheetVisible, setIsCountriesBottomSheetVisible] = useState(false);

    // Networks Fetching Logic (Replicated from OrderDetails/Context)
    const getNetworkOperatorsData = useCallback(async (packageCode: string) => {
        if (!packageCode) return { items: [] as ESimNetworkType[], count: 0 };

        try {
            const response = await getNetworksList({
                packageCode,
            });

            if (!response.withError && response.body?.data?.items) {
                const items: ESimNetworkType[] = response.body.data.items;
                const count = items.reduce(
                    (total: number, network) => total + (network.operators?.length || 0),
                    0
                );
                return { items, count };
            }
            if (response.withError) {
                return { items: [] as ESimNetworkType[], count: 0 };
            }
            return { items: [] as ESimNetworkType[], count: 0 };
        } catch (error: any) {
            console.error("Failed to fetch networks", error);
            return { items: [] as ESimNetworkType[], count: 0 };
        }
    }, []);

    const [networkOperators, setNetworkOperators] = useState<ESimNetworkType[]>([]);

    useEffect(() => {
        const loadNetworkOperators = async () => {
            if (!packageDetails?.packageCode) return;

            const { items } = await getNetworkOperatorsData(
                packageDetails.packageCode
            );

            setNetworkOperators(items);
        };

        loadNetworkOperators();
    }, [packageDetails, initialCountryCode, getNetworkOperatorsData]);


    const openNetworkBottomSheet = useCallback(() => {
        setIsNetworkBottomSheetVisible(true);
    }, []);

    const closeNetworkBottomSheet = useCallback(() => {
        setIsNetworkBottomSheetVisible(false);
    }, []);

    const openCountriesBottomSheet = useCallback(() => {
        setIsCountriesBottomSheetVisible(true);
    }, []);

    const closeCountriesBottomSheet = useCallback(() => {
        setIsCountriesBottomSheetVisible(false);
    }, []);

    const totalAmount = useMemo(() => {
        return debitAmount || packageDetails?.packagePrice || 0;
    }, [packageDetails, debitAmount]);

    const numberOfNetworks = useMemo(() => {
        return networkOperators.reduce(
            (total, network) => total + (network.operators?.length || 0),
            0,
        );
    }, [networkOperators]);

    const countriesList = useMemo(() => {
        const countryCodes = packageDetails?.countryCode || (initialCountryCode ? [initialCountryCode] : []);
        const countryNames = packageDetails?.countryName || (initialCountryCode ? [initialCountryCode] : []); // Should map code to name if possible, simplified fallback

        return countryCodes.map((code, index) => ({
            code,
            name: countryNames[index] || code,
        }));
    }, [packageDetails, initialCountryCode]);

    const numberOfCountries = useMemo(() => {
        return countriesList.length;
    }, [countriesList]);

    const amountDetails = useMemo((): ICellViewProps[] => {
        if (!packageDetails) return [];

        return [
            {
                id: 'total',
                title: { key: 'neoC&P.ConfPlan.Label1' },
                amount: totalAmount.toString(),
                currency: 'SAR',
            },
        ];
    }, [totalAmount, packageDetails]);

    // Determine area label
    const areaLabel = useMemo(() => {
        if (!packageDetails) return 'neoC&P.ConfRegion.Label2';
        return packageDetails.packageCategory?.toLowerCase() === 'country' ? 'neoC&P.ConfPlan.Label2' : 'neoC&P.ConfRegion.Label2'
    }, [packageDetails]);

    const planDetails = useMemo((): ICellViewProps[] => {
        if (!packageDetails) return [];

        const details: ICellViewProps[] = [];

        // Regional/Global package - show region/global name with countries link
        const numberOfCountriesText = t('neoC&P.Countries.Hint', { value: numberOfCountries });

        const isCountry = packageDetails.packageCategory?.toLowerCase() === 'country';

        details.push({
            id: 'area',
            title: { key: areaLabel },
            status: isCountry ? getPackageDisplayName(packageDetails)
                : `${getPackageDisplayName(packageDetails)} • ${numberOfCountriesText}`,
            ...(!isCountry) && { statusColor: viewStyle.linkColor.color },
            ...(!isCountry && { onPress: openCountriesBottomSheet }),
        });

        // Network Coverage
        details.push({
            id: 'network-coverage',
            title: { key: 'neoC&P.ConfPlan.Label3' },
            status: { key: 'neoC&P.ConfPlan.Hint', interpolationMap: { value: numberOfNetworks } },
            statusColor: viewStyle.linkColor.color,
            onPress: openNetworkBottomSheet,
        });

        // Package Name / Data Limit
        if (packageDetails.dataLimit && packageDetails.dataUnit) {
            details.push({
                id: 'package-name',
                title: { key: 'neoC&P.ConfCountr.Label5' }, // Package
                status: { key: `${packageDetails.dataLimit} ${packageDetails.dataUnit} ` },
            });
        }

        // Validity
        if (packageDetails.validity && packageDetails.validityUnit) {
            details.push({
                id: 'validity',
                title: { key: 'neoC&P.ConfCountr.Label6' }, // Validity
                status: { key: `${packageDetails.validity} ${packageDetails.validityUnit} ` },
            });
        }

        return details;
    }, [packageDetails, numberOfCountries, openCountriesBottomSheet, numberOfNetworks, openNetworkBottomSheet, areaLabel, t, viewStyle.linkColor.color]);


    const handleConfirm = useCallback(async () => {
        if (!packageDetails) {
            console.error('Package details missing:', { packageDetails });
            return;
        }

        if (!walletNumber) {
            dispatch(SetToast('Wallet info missing', 'danger'));
            return;
        }

        // Validation handled in previous screen.
        // We trust the debitAmount passed or packagePrice.

        // Navigate to OTP screen
        navigation.navigate(PrivateRoutes.ESIM2.OTP, {
            packageDetails,
            totalAmount: totalAmount,
            isRecharge,
            orderId,
            transactionReferenceId,
        });

    }, [navigation, packageDetails, totalAmount, isRecharge, orderId, transactionReferenceId, walletNumber, dispatch]);

    return {
        totalAmount,
        amountDetails,
        planDetails,
        handleConfirm,
        loading: isValidating,
        // Network bottom sheet
        isNetworkBottomSheetVisible,
        openNetworkBottomSheet,
        closeNetworkBottomSheet,
        networkList: networkOperators,
        // Countries bottom sheet
        isCountriesBottomSheetVisible,
        openCountriesBottomSheet,
        closeCountriesBottomSheet,
        countriesList,
        packageName: packageDetails ? getPackageDisplayName(packageDetails) : '',
    };
};

export default useController;
