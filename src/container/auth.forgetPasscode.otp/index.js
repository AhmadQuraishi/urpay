// @flow
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import API from '../../api';
import OTP from '../../components/OTP';
import {Loader} from '../../components/Loader';
import {SetToast} from '../../redux/redux.actions/setToast';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';
import {Util} from '../../util';
import {LOGIN_STATUS} from '../../redux/redux.actions/setLoginStatus';


type Props = {
    navigation: any,
    route: any,
};
export const ForgotPasscode_OTP = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);

    const [submitting, setSubmitting] = React.useState(false);


    const onSubmit = React.useCallback((OTP) => {
        return new Promise(async (resolve, reject) => {
            try {
                setSubmitting(true);
                //call OTP API

                const response = await API.API_Calls.Authentication.validateOTP({
                    purpose: Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_RESET_PASSWORD,
                    mobileNumber: reduxState.LoginProcessStatues.mobile,
                    otp: OTP,
                    otpRef: reduxState.LoginProcessStatues.otpRef,
                    otpToken: reduxState.LoginProcessStatues.otpToken,
                });
                if (response.withError === true) {
                    console.log('there is an Erri');
                    setSubmitting(false);
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    reject();
                    return;
                } else {


                    resolve();
                    //set OTP in reducer
                    API.setHeaderData({otpToken: response.body.otpToken});
                    dispatch(SetLoginProcessDataAction({otp: OTP}));
                    if (reduxState.LoginProcessStatues.requiredFields?.length) {
                        setSubmitting(false);
                        return props.navigation.navigate('ExpiryIDVerification');
                    }
                    const result = await API.API_Calls.Authentication.passwordResetAuthorization({
                        mobileNumber: reduxState.LoginProcessStatues.mobile,
                        poiNumber: reduxState.LoginProcessStatues.poiNumber,

                    });
                    //check if there is an error
                    if (result.withError === true) {
                        dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
                        setSubmitting(false);
                        return;
                    } else if (result.body.status === 'Denied') {
                        dispatch(SetToast(t('API ERROR'), 'warning'));
                        setSubmitting(false);
                        return;
                    }
                    setSubmitting(false);
                    API.setHeaderData({otpToken: result.body.OTPToken});
                    props.navigation.navigate('ForgotPasscode_Passcode');
                    return;

                }
            } catch (e) {
                setSubmitting(false);
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                reject();
            }
        });
    }, []);

    const goBack = React.useCallback(() => {
        if (reduxState.LoginStatus === LOGIN_STATUS.DEVICE_LOGGED_IN) {
            return props.navigation.navigate('LoginWithCamera');
        }
        return props.navigation.navigate('Registration');
    }, []);

    return (
        <View style={{flex: 1}}>
            <OTP navigation={props.navigation} title={t('authentication.verificationCode')}
                 message={t('authentication.messages.3')} close={goBack} onSubmit={onSubmit}
                 route={props.route}/>
            <Loader visible={submitting}/>
        </View>
    );
};
