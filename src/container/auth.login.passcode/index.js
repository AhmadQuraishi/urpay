// @flow
import * as React from 'react';
import {View} from 'react-native';
import Passcode from '../../components/Passcode';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import SetUserDetails from '../../redux/redux.actions/setUserDetails';
import {LOGIN_STATUS, SetLoginStatus} from '../../redux/redux.actions/setLoginStatus';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {Loader} from '../../components/Loader';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';
import AsyncStorage from '@react-native-community/async-storage';
import {Util} from '../../util';
import {PublicRoutes} from '../../routes/RoutesList';
import type {APIHeaderType} from '../../util/types';


type Props = {
    navigation: any,
    route: any,
};
export const Login_Passcode = (props: Props) => {
    const {t, i18n} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const [submitting, setSubmitting] = React.useState(false);

    const onOTPForgetPassword = React.useCallback(async () => {
        try {

            const response = await API.API_Calls.Authentication.generateOTP({
                mobileNumber: reduxState.LoginProcessStatues.mobile,
                purpose: Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_RESET_PASSWORD,
            });

            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                setSubmitting(false);
                return;
            } else {
                API.setHeaderData({otpToken: response.body.OTPToken});


                //set data in reducer
                dispatch(SetLoginProcessDataAction({
                    mobile: reduxState.LoginProcessStatues.mobile,
                    poiNumber: reduxState.LoginProcessStatues.poiNumber,
                    otpRef: response.body.OTPReference,
                    otpToken: response.body.OTPToken,
                }));
                setSubmitting(false);
                props.navigation.push('ForgotPasscode_OTP');
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
            setSubmitting(false);
            return;
        }
    });


    const onForgotPassword = React.useCallback(async () => {
        try {
            setSubmitting(true);


            const rulesInquiry = await API.API_Calls.Authentication.passwordResetRulesInquiry({
                mobileNumber: reduxState.LoginProcessStatues.mobile,
                'poi.number': reduxState.LoginProcessStatues.poiNumber,
            });

            if (rulesInquiry.withError === true) {
                dispatch(SetToast(API.getErrorMessage(rulesInquiry.errorCode), 'danger'));
                setSubmitting(false);
                return;
            }

            if (!rulesInquiry.isAllowed === true) {
                dispatch(SetToast(API.getErrorMessage(rulesInquiry.errorCode), 'danger'));
                setSubmitting(false);
                return;
            }


            if (rulesInquiry?.validationFields?.length) {
                dispatch(SetLoginProcessDataAction({
                    requiredFields: rulesInquiry.validationFields,
                }));
                if (rulesInquiry.isOTPRequired === true) {
                    console.log('here is the isOTPRequired', rulesInquiry.isOTPRequired);
                    return onOTPForgetPassword();
                }
                setSubmitting(false);
                return props.navigation.navigate('ExpiryIDVerification', {requiredFields: rulesInquiry.validationFields});
            } else {
                if (rulesInquiry.isOTPRequired === true) {
                    return onOTPForgetPassword();
                }
                console.log('uth', reduxState.LoginProcessStatues.poiNumber);
                const authorizedState = await API.API_Calls.Authentication.passwordResetAuthorization({
                    mobileNumber: reduxState.LoginProcessStatues.mobile,
                    poiNumber: reduxState.LoginProcessStatues.poiNumber,
                });
                if (authorizedState.withError === true) {
                    setSubmitting(false);
                    dispatch(SetToast(API.getErrorMessage(authorizedState.errorCode), 'danger'));
                    return;
                }
                console.log('here is what u need ', authorizedState.body);
                API.setHeaderData({otpToken: authorizedState.body.OTPToken});
                setSubmitting(false);
                return props.navigation.navigate('ForgotPasscode_Passcode');

            }


        } catch (e) {
            setSubmitting(false);
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            return;
        }
    }, []);

    const onSubmit = React.useCallback(async (passcode) => {
        return new Promise(async (resolve, reject) => {
            setSubmitting(true);
            try {
                var registerDeviceResponse = await API.API_Calls.Authentication.consumerRegisterDevice({
                    passcode: passcode,
                    mobile: reduxState.LoginProcessStatues.mobile,
                    poiNum: reduxState.LoginProcessStatues.poiNumber,
                });

                if (registerDeviceResponse.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(registerDeviceResponse.errorCode), 'danger'));
                    reject();
                    setSubmitting(false);
                    return;
                } else {
                    //store device id and refresh device id in async storage
                    await Util.SharedProcess.SaveLoggedInUserInLocalStorage({
                        deviceToken: registerDeviceResponse.body.deviceToken,
                        refreshDeviceToken: registerDeviceResponse.body.refreshDeviceToken,
                    });
                    //set device ID in the header
                    API.setHeaderData({deviceToken: registerDeviceResponse.body.deviceToken});
                }
            } catch (e) {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                reject();
                setSubmitting(false);
                return;
            }
            try {
                const response = await Util.SharedProcess.LoginProcess({
                    passcode: passcode,
                    lang: i18n.language,
                });
                dispatch(SetLoginProcessDataAction({
                    deviceId: registerDeviceResponse.body.deviceToken,
                    passcode: passcode,
                }));
                setSubmitting(false);
                //navigate to
                const isBioSupported = await Util.Functions.IsDeviceSupportBio();
                if (isBioSupported) {
                    props.navigation.navigate('Auth_EnableBio');
                } else {
                    props.navigation.navigate('Auth_EnableNotification');
                }

                resolve();
            } catch (e) {
                reject();
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                setSubmitting(false);
            }

            if (reduxState.LoginProcessStatues.isChangeMobile === true) {
                changeMobile();
            }


        });
    }, []);

    const changeMobile = async () => {
        try {
            const response = await API.API_Calls.Authentication.changeMobile({
                consumerId: reduxState.LoginProcessStatues.poiNumber,
                newMobileNumber: reduxState.LoginProcessStatues.mobile,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }
            props.navigation.reset({index: 0, routes: [{name: PublicRoutes.AUTHENTICATION.LOGIN_PASSCODE}]});
        } catch (e) {
            console.log(e);
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
    };

    const close = () => {
        //if the user clicks on back we will redirect to login page
        props.navigation.navigate(PublicRoutes.AUTHENTICATION.REGISTRATION);
    };

    return (
        <View style={{flex: 1}}>
            <Passcode submitting={false} navigation={props.navigation} close={close}
                      message={t('authentication.messages.4')} onSubmit={onSubmit}
                      route={props.route}
                      forgotPasswordVisable={true}
                      forgotPasswordAction={onForgotPassword}
                      title={t('authentication.passcode')}/>
            <Loader visible={submitting}/>
        </View>
    );
};
