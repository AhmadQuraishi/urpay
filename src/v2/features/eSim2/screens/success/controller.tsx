import { useCallback, useEffect, useState } from 'react';
import { useNavigation, useRoute, RouteProp, useFocusEffect, CommonActions } from '@react-navigation/native';
import { BackHandler } from 'react-native';
import { useDispatch } from 'react-redux';
import { SetToast } from 'src/redux/redux.actions';
import API from 'src/api';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
// import { useESimContext } from '../../context'; // eSim2 might not have context yet or different one.
// The context provided: isSupportedEsim, installESim, setIsRecharge, isRecharge
// I should replicate or mock these if context isn't available.
// "isSupportedEsim" is usually true for eSim2 feature enabled devices?
// "installESim" triggers native module.
// "setIsRecharge" updates context state.
import { getOrderDetails, getPackageConsumption } from '../../api'; // eSim2 API
import { formatDateLocalized } from 'src/util/dateUtil';
import { Platform, Linking } from 'react-native';
import { installESim } from '../../utils';

type RouteParams = {
    amount?: number;
    transactionReferenceId?: string;
    isRecharge?: boolean; // Passed from OTP/Confirmation
};

export const useController = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<RouteProp<{ params: RouteParams }, 'params'>>();
    const dispatch = useDispatch();
    
    // Fallback/Local state for context-like values
    const [isSupportedEsim, setIsSupportedEsim] = useState(true); 
    // In eSim2 dashboard controller I saw "const [isSupportedEsim] = useState(true);"
    
    const { amount, transactionReferenceId, isRecharge } = route.params || {};

    const [orderData, setOrderData] = useState<any>(null);
    const [isShareTriggered, setIsShareTriggered] = useState(false);


    // Get order details to retrieve activation code
    const fetchOrderDetails = useCallback(async () => {
        if (!transactionReferenceId) return;

        try {
            // Fetch both order details and consumption data in parallel
            const [orderResponse, consumptionResponse] = await Promise.all([
                getOrderDetails({ orderReference: transactionReferenceId }),
                getPackageConsumption({ orderReference: transactionReferenceId })
            ]);

            if (orderResponse.withError) {
                throw orderResponse;
            }

            let orderInfo: any = {};
            if ('body' in orderResponse && orderResponse.body) {
                const responseBody: any = orderResponse.body;
                const { countryCode = [], countryName = [] } = responseBody.data || {};
                const countryMapping = Array.isArray(countryCode) && Array.isArray(countryName)
                    ? countryCode.map((code: string, index: number) => ({
                        code,
                        name: countryName[index] || 'Unknown',
                    }))
                    : [];

                orderInfo = {
                    ...responseBody.data,
                    countryMapping,
                };
            }

            // Merge consumption data if available
            if (!consumptionResponse.withError && 'body' in consumptionResponse && consumptionResponse.body) {
                const consumptionBody: any = consumptionResponse.body;
                const consumptionData = consumptionBody.data || {};
                
                orderInfo = {
                    ...orderInfo,
                    ...consumptionData,
                    // Ensure specific fields needed for Success screen are set if they differ
                    dataAllocated: consumptionData.dataAllocated,
                    dataUnit: consumptionData.dataUnit,
                    endDate: formatDateLocalized(consumptionData.endDate, false, true),
                    
                     // Map V1 keys if needed. V2 API methods seem to return similar structure.
                };
            }

            setOrderData(orderInfo);
        } catch (e: any) {
            const errorMessage = API.getErrorMessage(e.errorCode, e);
            dispatch(SetToast(errorMessage, 'danger'));
        }
    }, [transactionReferenceId, dispatch]);

    useEffect(() => {
        fetchOrderDetails();
    }, [fetchOrderDetails]);

    // Navigate to orders list with refresh flag
    const handleDonePress = useCallback(() => {
        try {
             navigation.popToTop(); // Clear stack to top
        } catch (error) {
            
        }
       
        // navigation.navigate(PrivateRoutes.ESIM2.DASHBOARD, { shouldRefresh: true });
        // Reset to Dashboard
        //  navigation.dispatch(
        //     CommonActions.reset({
        //         index: 0,
        //         routes: [
        //             {
        //                 name: PrivateRoutes.ESIM2.DASHBOARD,
        //                 params: { shouldRefresh: true }
        //             },
        //         ],
        //     })
        // );
    }, [navigation]);

    // Handle hardware back button - navigate to dashboard instead of going back to OTP
    // useFocusEffect(
    //     useCallback(() => {
    //         const onBackPress = () => {
    //             handleDonePress();
    //             return true; // Prevent default back behavior
    //         };

    //         BackHandler.addEventListener('hardwareBackPress', onBackPress);

    //         return () => {
    //             BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    //         };
    //     }, [handleDonePress])
    // );

    // Handle eSIM activation - opens device settings
    const handleActivatePress = useCallback(async () => {
        const activationCode = orderData?.activationCode;
        if (!activationCode) {
            dispatch(SetToast('Activation code not available', 'danger'));
            return;
        }
        installESim(activationCode, dispatch);
    }, [orderData, dispatch]);

    // Handle share functionality
    const handleShare = useCallback(() => {
        if (!orderData?.qrCode) {
            return;
        }
        setIsShareTriggered(true);
    }, [orderData]);

    return {
        amount,
        isSupportedEsim,
        isRecharge,
        orderData,
        isShareTriggered,
        setIsShareTriggered,
        handleDonePress,
        handleActivatePress,
        handleShare,
    };
};

export default useController;
