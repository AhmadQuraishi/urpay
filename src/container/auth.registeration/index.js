// @flow
import * as React from 'react';
import {View} from 'react-native';
import {useDispatch} from 'react-redux';
import {Field} from 'formik';
import style from './style';
import i18n from '../../i18next/i18n';
import API from '../../api';
import {AppHeader} from '../../components/AppHeader';
import InputField from '../../components/inputFields/TextInputField';
import Button from '../../components/Button';
import Text from '../../components/Text';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';
import {useTranslation} from 'react-i18next';


type Props = {
    navigation: any,
    route: any,
};
export const Registration = (props: Props) => {
    const dispatch = useDispatch();
    const {t} = useTranslation();
    const idRef = React.useRef();

    React.useEffect(() => {
        //clear flag in case the user cancel change mobile number
        dispatch(SetLoginProcessDataAction({
                isChangeMobile: undefined,
                isChangeMobileRequireVerification: undefined,
            }),
        );
    }, []);

    const goBack = React.useCallback(() => {
        props.navigation.navigate('Tour');
    }, []);

    const navigateToLogin = React.useCallback(() => {
        props.navigation.push('Login');
    }, []);


    /**
     * handle form submit
     * @type {function(*, *): Promise<undefined>}
     */
    const onSubmit = React.useCallback(async (values, actions) => {
        //get mobile number and concatenate with '05';
        const mobile = Util.Constants.COUNTRY_CODE + values.mobile.substring(1);

        //check if the user is registered and based on that we will redirect the user
        let registrationInfo: { isRegistered: boolean, isMobileChanged: boolean };
        let preLoginResponse;
        let otpPurpose;
        try {
            //check if the user is registered in
            preLoginResponse = await API.API_Calls.Authentication.preLogin({
                mobile: mobile,
                poiNum: values.id,
            });

            //check if there is an error
            if (preLoginResponse.withError === true) {
                dispatch(SetToast(API.getErrorMessage(preLoginResponse.errorCode), 'danger'));
                actions.setSubmitting(false);
                return;
            } else if (preLoginResponse.body.isRegistered === true) {
                registrationInfo = {
                    isRegistered: true,
                    isMobileChanged: preLoginResponse.body.isMobileChanged,
                };
            } else {
                registrationInfo = {
                    isRegistered: false,
                    isMobileChanged: false,
                };
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
            actions.setSubmitting(false);
            return;
        }

        //check if the user is trying to change mobile number.
        if (registrationInfo.isRegistered === true && registrationInfo.isMobileChanged === true) {
            Util.Functions.Alert('Change Mobile', 'Are you sure you want to change mobile number?', '33', 'Yes', 'Cancel', async (id, isSuccess) => {
                if (isSuccess) {
                    try {
                        const response = await API.API_Calls.Authentication.validateMobileChange({
                            consumerId: values.id,
                            newMobileNumber: mobile,
                        });
                        if (response.withError === true) {
                            dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                            actions.setSubmitting(false);
                            return;
                        }
                        if (response.body.changeRule === API.CONSTANTS.VALIDATE_CHANGE_MOBILE_RULES.NOT_ALLOWED) {
                            dispatch(SetToast('You are not allowed to change mobile number. You have to verify your account', 'warning'));
                            return;
                        } else if (response.body.changeRule === API.CONSTANTS.VALIDATE_CHANGE_MOBILE_RULES.ALLOWED) {
                            otpPurpose = Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_LOGIN_NEW_MOBILE;
                            dispatch(SetLoginProcessDataAction({
                                    isChangeMobile: true,
                                    isChangeMobileRequireVerification: false,
                                }),
                            );
                        } else if (response.body.changeRule === API.CONSTANTS.VALIDATE_CHANGE_MOBILE_RULES.VERIFICATION_REQUIRED) {
                            otpPurpose = Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_LOGIN_NEW_MOBILE;
                            dispatch(SetLoginProcessDataAction({
                                    isChangeMobile: true,
                                    isChangeMobileRequireVerification: true,
                                }),
                            );
                        } else {
                            dispatch(SetLoginProcessDataAction({isChangeMobile: undefined}));
                            dispatch(SetToast('Something wrong', 'danger'));
                            return;
                        }
                    } catch (e) {
                        console.log(e);
                        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
                        return;
                    }

                } else {
                    return;
                }
                //send the OTP
                try {
                    let otpPurpose;
                    if (registrationInfo.isRegistered === false) {
                        otpPurpose = Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_REGISTRATION;
                    } else {
                        if (registrationInfo.isMobileChanged === true) {
                            otpPurpose = Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_LOGIN_NEW_MOBILE;
                        } else {
                            otpPurpose = Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_LOGIN;
                        }
                    }

                    const response = await API.API_Calls.Authentication.generateOTP({
                        mobileNumber: mobile,
                        purpose: otpPurpose,
                    });

                    if (response.withError === true) {
                        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                        actions.setSubmitting(false);
                        return;
                    } else {
                        actions.setSubmitting(false);

                        //set data in reducer
                        dispatch(SetLoginProcessDataAction({
                            mobile: mobile,
                            poiNumber: values.id,
                            otpRef: response.body.OTPReference,
                            otpToken: response.body.OTPToken,
                            otpPurpose: otpPurpose,
                        }));
                        API.setHeaderData({otpToken: response.body.OTPToken});
                        if (registrationInfo.isRegistered === false) {
                            props.navigation.push('Registration_OTP');
                        } else {
                            props.navigation.push('Login_OTP');
                        }
                    }
                } catch (e) {
                    dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
                    actions.setSubmitting(false);
                }
            });

        }


    }, []);

    return (
        <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_4}}>
            <AppHeader headerText={t('general.getStarted')} bgColor={'color_1'}/>
            <>
                <Form initialValues={{mobile: '', id: ''}} onSubmit={onSubmit}
                      validateSchema={Util.FormValidations.registration}>
                    {
                        ({handleSubmit, isSubmitting}) => (
                            <FormBody>
                                <Field name={'mobile'} component={InputField} keyboardType={'phone-pad'}
                                       label={i18n.t('authentication.mobile')} placeholder={'05XXXXXX'}
                                       style={{marginBottom: 20}} nextAutoSelectedRef={idRef} blurOnSubmit={false}/>
                                <Field forwardRef={idRef} name={'id'} component={InputField} keyboardType={'numeric'}
                                       label={i18n.t('authentication.id')} placeholder={i18n.t('general.messages.1')}
                                       style={{marginBottom: 20}}/>
                                <Button label={i18n.t('authentication.next')} action={handleSubmit}
                                        loading={isSubmitting} shape={'round'}
                                        type={'primary'}
                                        style={{width: '100%', marginTop: 20}}
                                        disabled={isSubmitting}/>
                            </FormBody>
                        )
                    }
                </Form>
            </>

        </View>
    );
};
