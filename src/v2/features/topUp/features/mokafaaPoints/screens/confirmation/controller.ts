import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useTopupContext } from "../../../../context/topupContext";
import { useTheme } from "src/Theme/useTheme";
import API from "src/api";
import { useDispatch, useSelector } from "react-redux";
import { SetToast } from "urpay/redux/redux.actions";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { StackActions, useNavigation } from "@react-navigation/native";
import { getUserWallets } from "urpay/redux/redux.selectors";
import { Util } from "urpay/utils/index";
import { t } from "i18next";
import { BUTTON_APPEARANCE } from "src/v2/components/atoms/button/constants";
import { useLimitConsumption } from "src/v2/hooks/useLimitConsumption";

const useController = () => {
    const { AppStylesV2 } = useTheme();
    const { amount, points } = useTopupContext();
    const [loader, setLoader] = useState(false);
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const userWallets = useSelector(getUserWallets);
    const { limit, getConsumption, consumptionLoading } = useLimitConsumption();

    const amountDetails = useMemo(() => {
        return [
            {
                id: "1",
                title: {key:"neoC&P.Mokafaa.Label1"},
                amount: amount.toString(),
                currency: "SAR",
                amountColor: AppStylesV2.primary,
                button:{iconName: 'OutlinedEditPen', onPress: () => onChangeAmountOrPoints('1',undefined), type: 'icon_button',appearance: BUTTON_APPEARANCE.SMALL},
            },
            {
                id: "2",
                title: {key:"neoC&P.Mokafaa.Label2"},
                amount: points.toString(),
                currency: "PTS",
                amountColor: AppStylesV2.primary,
                button:{iconName: 'OutlinedEditPen', onPress: () => onChangeAmountOrPoints('1',undefined), type: 'icon_button',appearance: BUTTON_APPEARANCE.SMALL},
            },
        ];
    }, [amount, points]);

    useEffect(() => {
        getConsumption(userWallets[0].id, 'INCOMING');
    }, [userWallets[0].id]);

    const onChangeAmountOrPoints = useCallback(async (id:any,item:any) => {
       navigation.dispatch(StackActions.pop(1));
    }, [navigation]);

    const validateTxn = async () => {
        setLoader(true);
        const decimalAmount = (Math.round(amount * 100) / 100).toFixed(
            2
        );

        try {
            const response = await API.API_Calls.TopUp.loyaltyPointTopupValidate({
                amount: Number(decimalAmount),
                currency: Util.Constants.CURRENCIES_LIST.SAR,
                txnType: Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY,
                walletNum: userWallets[0].id,
            } as any);
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                setLoader(false);
                return;
            }
            initiatOTP({
                redeemedPoints: response.body.loyaltyPoints,
                pointsCost: response.body.amount,
            });
        } catch (e: any) {
            console.error('loyaltyPointTopupValidate', e);
            setLoader(false);
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        }
    };


    const initiatOTP = async (validTransaction) => {
        try {
            const response = await API.API_Calls.TopUp.loyaltyPointTopupInitiat({
                walletNum: userWallets[0].id,
                amount: parseFloat(validTransaction.pointsCost),
                currency: Util.Constants.CURRENCIES_LIST.SAR,
                txnType: Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY,
                loyaltyPoints: validTransaction.redeemedPoints,
            });
            if (response.withError === true) {
                throw response;
            }
            let a = {
                ref: response.body.txnRefNum,
                mobile: response.body.mobileNumber,
                otpToken: response.body.otpToken,
                xVerificationToken: response.body.xVerificationToken,
            };
            (navigation as any).navigate(PrivateRoutes.TOPUP.LOYALTY.OTP, {
                // ...props,
                otpData: a,
                resendOTP: () => {
                    initiatOTP(validTransaction);
                },
            });
            setLoader(false);
        } catch (e: any) {
            if (e.errorCode === API.CONSTANTS.ERRORS.DAILY_LIMIT_EXCEEDED) {
                dispatch(
                    SetToast(t('AddMoney.Limit.ErrorMsg', { amount: limit.totalDailyIncomingRemainingLimit || 0 }), 'danger')
                );
            } else {
                dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
                setLoader(false);
                return;
            }
        }
    };
    return {
        amountDetails,
        validateTxn,
        isLoading: loader,
    };
};

export default useController;