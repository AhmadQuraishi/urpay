// @flow
import * as React from 'react';
import {View} from 'react-native';
import Passcode from '../../components/Passcode';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {LOGIN_STATUS, SetLoginStatus} from '../../redux/redux.actions/setLoginStatus';
import {useDispatch, useSelector} from 'react-redux';
import {Util} from '../../util';
import {useTranslation} from 'react-i18next';
import CustomToast from '../../components/customToast';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useNavigation} from '@react-navigation/native';

type Props = {
    close: (isSuccess: boolean)=>void,
    isScanningQRCode: boolean,
};
export const Login_WithCamera_Passcode = (props: Props) => {
    const {t, i18n} = useTranslation();
    const navigation = useNavigation();
    const [submitting, setSubmitting] = React.useState(false);
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);

    const onOTPForgetPassword = React.useCallback(async () => {
        try {
            const response = await API.API_Calls.Authentication.generateOTP({
                mobileNumber: reduxState.LoginProcessStatues.mobile,
                purpose: Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_RESET_PASSWORD,
            });

            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));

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
                close();
                return navigation.push('ForgotPasscode_OTP');
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));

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
            console.log('here is the rulesInquiry', rulesInquiry);
            if (!rulesInquiry.isAllowed) {
                dispatch(SetToast(API.getErrorMessage(rulesInquiry.errorCode), 'danger'));
                setSubmitting(false);
                return;
            }


            if (rulesInquiry?.validationFields?.length) {
                dispatch(SetLoginProcessDataAction({
                    requiredFields: rulesInquiry.validationFields,
                }));
                if (rulesInquiry.isOTPRequired) {
                    return onOTPForgetPassword();
                }
                close();
                return navigation.navigate('ExpiryIDVerification', {requiredFields: rulesInquiry.validationFields});
            } else {
                if (rulesInquiry.isOTPRequired) {
                    return onOTPForgetPassword();
                }
                console.log('uth', reduxState.LoginProcessStatues.poiNumber);
                const authorizedState = await API.API_Calls.Authentication.passwordResetAuthorization({
                    mobileNumber: reduxState.LoginProcessStatues.mobile,
                    poiNumber: reduxState.LoginProcessStatues.poiNumber,
                });
                if (authorizedState.withError == true) {

                    dispatch(SetToast(API.getErrorMessage(authorizedState.errorCode), 'danger'));
                    setSubmitting(false);
                    return;
                }
                close();
                setSubmitting(false);
                return navigation.navigate('ForgotPasscode_Passcode');

            }


        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            return;
        }
    }, []);

    const onSubmit = React.useCallback(async (passcode) => {
        return new Promise(async (resolve, reject) => {
            try {
                setSubmitting(true);
                await Util.SharedProcess.LoginProcess({passcode: passcode, lang: i18n.language});
                setSubmitting(false);
                if (props.isScanningQRCode === true) {
                    props.close(true);
                } else {
                    dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
                }
            } catch (e) {
                setSubmitting(false);
                reject();
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger', false));
            }
        });
    }, []);

    const close = () => {
        props.close();
    };
    return (
        <View style={{flex: 1}}>
            <CustomToast isParent={false}>
                <Passcode submitting={submitting} navigation={{}} close={close}
                          message={t('authentication.messages.4')} onSubmit={onSubmit} route={{}}
                          title={t('authentication.passcode')}
                          forgotPasswordVisable={true}
                          forgotPasswordAction={onForgotPassword}
                />
            </CustomToast>
        </View>
    );
};
Login_WithCamera_Passcode.defaultProps = {};
