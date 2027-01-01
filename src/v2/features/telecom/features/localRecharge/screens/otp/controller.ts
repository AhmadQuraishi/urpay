import { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import API from "urpay/api";
import { SetToast } from "urpay/redux/redux.actions";
import { getUserWallets, getUserMobile } from "urpay/redux/redux.selectors";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { Util } from "urpay/utils";
import { useLocalRechargeContext } from "../../context";
import { PROVIDERS, PROVIDERS_SUFFIX } from "../../../../util/constants";
import { toApiMobileNumber } from "../../utils/mobileNumber";



const useController = () => {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const userWallets = useSelector(getUserWallets);
    const userMobile = useSelector(getUserMobile);
    const [isExecuting, setIsExecuting] = useState(false);

    const { provider, mobileNumber, executeData, product } = useLocalRechargeContext();
    const screenNameSuffix = PROVIDERS_SUFFIX[String(provider?.id)];

    // Get total with VAT from executeData
    const totalWithVat = useMemo(() => {
        if (!executeData?.TotalTransactionAmount?.value) {
            return 0;
        }
        return executeData.TotalTransactionAmount.value;
    }, [executeData]);

    // Prepare OTP data with purpose and params
    const otpData = useMemo(() => {
        if (!provider) return null;

        const purpose = {
            [PROVIDERS.STC]: Util.Constants.OTP_GENERATION_PURPOSE.SAWA_RECHARGE,
            [PROVIDERS.ZAIN]: Util.Constants.OTP_GENERATION_PURPOSE.ZAIN_RECHARGE,
            [PROVIDERS.MOBILY]: Util.Constants.OTP_GENERATION_PURPOSE.MOBILY_RECHARGE,
        }[String(provider.id)];

        const dateFormat = new Date().toISOString().replace('T', ' ').slice(0, 19);

        return {
            purpose,
            params: {
                AMOUNT: parseFloat(totalWithVat.toString()).toString(),
                DATE_TIME: dateFormat,
            },
        };
    }, [provider, totalWithVat]);

    // Format mobile number for API calls
    const getFormattedNumber = useCallback(
        () => toApiMobileNumber(mobileNumber),
        [mobileNumber]
    );

    const isServiceNumber = useCallback((number: string) => {
        return number.slice(0, 1) === '8' || number.slice(0, 2) === '08';
    }, []);

    // Execute recharge transaction based on provider
    const executeTransaction = useCallback(async () => {
        if (!provider || !product || !userWallets?.[0]) {
            return;
        }


        setIsExecuting(true);
        try {
            const productCode = (product as any).productCode;
            const productId = product.id ?? (product as any).productId;
            const formattedMobile = getFormattedNumber();
            let response;

            if (String(provider.id) === PROVIDERS.STC) {

            
                response = await API.API_Calls.SawaRechargeV2.executeSawaRechargeFee({
                    walletNumber: userWallets[0].id,
                    productId:productId,
                    ...(isServiceNumber(mobileNumber || '')
                        ? { serviceNumber: formattedMobile }
                        : { mobileNumber: formattedMobile }),
                }as any);
            } else if (String(provider.id) === PROVIDERS.ZAIN) {
                response = await API.API_Calls.SawaRechargeV2.executeZainRechargeFee({
                    walletNumber: userWallets[0].id,
                    productId: productId,
                    serviceNumber: '+966' + formattedMobile,
                }as any);
            } else if (String(provider.id) === PROVIDERS.MOBILY) {
                response = await API.API_Calls.SawaRechargeV2.executeMobilyRechargeFee({
                    walletNumber: userWallets[0].id,
                    productId: productId,
                    serviceNumber: '+966' + formattedMobile,
                }as any);
            } else {
                throw new Error('Invalid provider');
            }

            if (response.withError === true) {
                throw response;
            }

            // Navigate to success screen
            (navigation as any).navigate(PrivateRoutes.TELECOM.LOCAL.SUCCESS, {
                provider,
                product,
                executeData,
                screenNameSuffix,
            });
        } catch (e: any) {
            console.error('executeTransaction error:', e);
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            (navigation as any).goBack();
        } finally {
            setIsExecuting(false);
        }
    }, [provider, product, userWallets, mobileNumber, getFormattedNumber, isServiceNumber, executeData, navigation, dispatch]);

    // Handle OTP completion - execute transaction after OTP validation
    const handleCompleteOTP = useCallback(async (otpResponse: any) => {
        await executeTransaction();
    }, [executeTransaction]);


    // Ensure otpData is never null
    const safeOtpData = otpData || { purpose: '', params: {} };

    return {
        otpData: safeOtpData,
        handleCompleteOTP,
        loading: isExecuting,
    };
};

export default useController;

