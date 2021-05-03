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


type Props = {};
export const Registration_OTP = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);
    const [forceResend, setForceResend] = React.useState(false);

    const [submitting, setSubmitting] = React.useState(false);


    const onSubmit = React.useCallback((OTP) => {
        return new Promise(async (resolve, reject) => {
            try {
                setSubmitting(true);
                //call OTP API
                const response = await API.API_Calls.Authentication.validateOTP({
                    purpose: reduxState.LoginProcessStatues.otpPurpose,
                    mobileNumber: reduxState.LoginProcessStatues.mobile,
                    otp: OTP,
                    otpRef: reduxState.LoginProcessStatues.otpRef,
                    otpToken: reduxState.LoginProcessStatues.otpToken,
                });
                if (response.withError === true) {
                    if (response.errorCode === 'E430057') {
                        setForceResend(true);
                        dispatch(SetToast(t('authentication.messages.16'), 'success'));
                    } else {
                        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    }
                    ;
                    setSubmitting(false);
                    resolve();
                } else {
                    API.setHeaderData({otpToken: response.body.otpToken});
                    setSubmitting(false);
                    resolve();
                    //set OTP in reducer
                    dispatch(SetLoginProcessDataAction({otp: OTP}));
                    props.navigation.navigate('Registration_Passcode');
                }
            } catch (e) {
                console.log(e);
                setSubmitting(false);
                if (e.errorCode === 'E430057') {
                    setForceResend(true);
                    dispatch(SetToast(t('authentication.messages.16'), 'success'));
                } else {
                    dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                }
                reject();
            }
        });
    }, []);


    const resendAction = async () => {
        try {
            const response = await API.API_Calls.Authentication.resendOTP({
                otpRef: reduxState.LoginProcessStatues.otpRef,
                mobileNumber: reduxState.LoginProcessStatues.mobile,
                purpose: reduxState.LoginProcessStatues.otpPurpose,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                dispatch(SetToast(t('authentication.messages.16'), 'success'));
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        }
    };

    const goBack = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    return (
        <View style={{flex: 1}}>
            <OTP setForceResend={setForceResend} forceResend={forceResend} navigation={props.navigation}
                 title={t('authentication.verificationCode')}
                 resendAction={resendAction}
                 message={t('authentication.messages.3')} close={goBack} onSubmit={onSubmit}
                 route={props.route}/>
            <Loader visible={submitting}/>
        </View>
    );
};
