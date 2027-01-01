import { useNavigation, useRoute } from "@react-navigation/native";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { getMobile, getPoiNumber } from "urpay/redux/redux.selectors";
import { SetLoginProcessDataAction, SetToast } from "urpay/redux/redux.actions";
import API from "urpay/api";
import React from "react";
import { PrivateRoutes } from "src/v2/routes/RoutesList";

const useController = () => {
    const route = useRoute();
    const navigation = useNavigation<any>();
    const { oldPasscode, newPasscode } = route.params as { oldPasscode: string, newPasscode: string };
    const [isLoading, setIsLoading] = useState(false);
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const loginMobile = useSelector(getMobile);
    const loginPoiNumber = useSelector(getPoiNumber);

    const onSubmit = React.useCallback(async (passcode: string) => {
        try {
            console.log('ConfirmPasscodeScreen', passcode);
            setIsLoading(true);
            //validate passcode if match the original passcode
            if (passcode !== newPasscode) {
                dispatch(SetToast(t('authentication.messages.22'), 'warning'));
                setIsLoading(false);


                return;
            }

            await onChangePasscode(passcode);

            setIsLoading(false);
        } catch (e: any) {
            setIsLoading(false);
            // console.tron.log('NPC Exception 1', e.errorCode);
            console.error('ConfirmPasscodeScreen', e);
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
    }, []);


    const onChangePasscode = React.useCallback(
        async (passcode) => {
            try {
                setIsLoading(true);

                const rulesInquiry =
                    await API.API_Calls.Authentication.passwordResetRulesInquiry({
                        mobileNumber: loginMobile,
                        isLogedIn: true,
                        'poi.number': loginPoiNumber,
                    } as any);

                if (rulesInquiry.withError === true) {
                    dispatch(
                        SetToast(API.getErrorMessage(rulesInquiry.errorCode), 'danger')
                    );
                    setIsLoading(false);
                    return;
                }

                if (!rulesInquiry.isAllowed === true) {
                    dispatch(
                        SetToast(API.getErrorMessage(rulesInquiry.errorCode), 'danger')
                    );
                    setIsLoading(false);
                    return;
                }

                if (rulesInquiry?.validationFields?.length) {
                    // withQuestion.current = true;
                    dispatch(
                        SetLoginProcessDataAction({
                            requiredFields: rulesInquiry.validationFields,
                        })
                    );
                    setIsLoading(false);
                    navigation.navigate(PrivateRoutes.DASHBOARD.CHANGE_PIN_CODE_OTP, { oldPasscode, newPasscode });
                    // setSubmitting(false);
                    // //questions and no otp
                    // return multiStepFlowContext.setInnerActiveStep(4);
                } else {
                    navigation.navigate(PrivateRoutes.DASHBOARD.CHANGE_PIN_CODE_OTP, { oldPasscode, newPasscode });
                }
            } catch (e: any) {
                setIsLoading(false);
                // console.tron.log(' NPC Exception2', e.errorCode);
                console.error('ConfirmPasscodeScreen', e);
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                return;
            }
        },
        [dispatch, loginMobile, loginPoiNumber, navigation, oldPasscode, newPasscode]
    );
    return {
        onSubmit: onSubmit
    }
}

export default useController;