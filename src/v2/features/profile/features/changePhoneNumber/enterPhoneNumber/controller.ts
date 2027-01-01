import { useCallback, useMemo, useState } from "react";
import { FIELD_TYPES, VALIDATION_TYPES } from "src/v2/components/organisms/formBuilder/constants";
import { useDispatch, useSelector } from "react-redux";
import { getMobile, getPoiNumber, getUserMobile, getUserPoiNumber, getUserTierDetails } from "urpay/redux/redux.selectors";
import { useTranslation } from "react-i18next";
import { SetToast } from "urpay/redux/redux.actions/setToast";
import API from "urpay/api";
import { Util } from "urpay/utils/index";
import { SetLoginProcessDataAction } from "urpay/redux/redux.actions";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { useNavigation } from "@react-navigation/core";
import { FormConfig } from "src/v2/components/organisms/formBuilder/types";

const useController = () => {
    const userMobile = useSelector(getUserMobile);
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const navigation = useNavigation<any>();
    const poiNumber = useSelector(getUserPoiNumber);
    const tierDetails = useSelector(getUserTierDetails);
    const userPoiNumber = useSelector(getPoiNumber);


    const formConfig: FormConfig = useMemo(() => {
        return {
            id: 'change-phone-number',
            sections: [
                {
                    name: 'phone-number-section',
                    order: 1,
                    fields: [
                        {
                            name: 'currentPhoneNumber',
                            label: { key: 'neopProfile.Mobile.Placeholder1' },
                            type: FIELD_TYPES.TEXT,
                            disabled: true,
                        },
                        {
                            name: 'newPhoneNumber',
                            label: { key: 'neopProfile.Mobile.Placeholder2' },
                            type: FIELD_TYPES.PHONE,
                            required: true,
                            withCountryCode: false,
                            validation: [
                                {
                                    type: VALIDATION_TYPES.REQUIRED,
                                    message: { key: 'errorCodes.E590001' },
                                },
                                {
                                    type: VALIDATION_TYPES.PATTERN,
                                    pattern: '^05[0-9]{8}$',
                                    message: { key: 'errorCodes.E800847' },
                                },
                            ],
                        },
                    ],
                },
            ],
        }
    }, [userMobile]);

    const onSubmit = useCallback(
        async (values: any) => {
            //get mobile number and concatenate with '05';
            const mobile = Util.Constants.COUNTRY_CODE + values.newPhoneNumber.substring(1);
            if (mobile === userMobile) {
                Util.Functions.Alert(
                    t('profile.Error'),
                    t('Family.NumberError.Description'),
                    1,
                    t('general.ok'),
                    '',
                    () => { }
                );
                return;
            }

            try {
                const response =
                    await API.API_Calls.Authentication.validateMobileChange({
                        consumerId: poiNumber || userPoiNumber,
                        newMobileNumber: mobile,
                    });
                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                if (
                    response.body.changeRule ===
                    API.CONSTANTS.VALIDATE_CHANGE_MOBILE_RULES.NOT_ALLOWED
                ) {
                    dispatch(SetToast(t('authentication.messages.31'), 'warning'));
                    return;
                } else if (
                    response.body.changeRule ===
                    API.CONSTANTS.VALIDATE_CHANGE_MOBILE_RULES.ALLOWED
                ) {

                    dispatch(
                        SetLoginProcessDataAction({
                            isChangeMobile: true,
                            isChangeMobileRequireVerification: false,
                        })
                    );
                } else if (
                    response.body.changeRule ===
                    API.CONSTANTS.VALIDATE_CHANGE_MOBILE_RULES.VERIFICATION_REQUIRED ||
                    API.CONSTANTS.VALIDATE_CHANGE_MOBILE_RULES
                        .VERIFICATION_REQUIRED_BY_PARENT
                ) {

                    dispatch(
                        SetLoginProcessDataAction({
                            isChangeMobile: true,
                            isChangeMobileRequireVerification: true,
                        })
                    );
                } else {
                    dispatch(SetLoginProcessDataAction({ isChangeMobile: undefined }));
                    dispatch(SetToast('Something wrong', 'danger'));
                    return;
                }
            } catch (e: any) {
                console.error(e);
                dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
                return;
            }

            //send the OTP
            navigation.navigate(PrivateRoutes.DASHBOARD.CHANGE_MOBILE_OTP, { mobile: mobile });
        },
        [poiNumber, dispatch, t, userPoiNumber]
    );


    return {
        formConfig,
        onSubmit,
        userMobile,
    }
}

export default useController;