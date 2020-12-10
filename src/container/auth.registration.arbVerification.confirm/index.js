// @flow
import * as React from 'react';
import {View} from 'react-native';
import API from '../../api';
import OTP from "../../components/OTP";
import {useTranslation} from "react-i18next";
import type {ReducerTypes} from "../../redux/redux.reducers";
import {useDispatch, useSelector} from "react-redux";
import {SetToast} from "../../redux/redux.actions/setToast";


type Props = {
    navigation: any,
};
export const Registration_ARBVerification_OTP = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);
    const [submitting, setSubmitting] = React.useState(false);

    const close = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    const onSubmit = React.useCallback(async (otp: string) => {
        return new Promise(async(resolve, reject) => {
            try {
                setSubmitting(true);
                const response = await API.API_Calls.Authentication.confirmARBConsumerVerification({
                    otpValue: otp,
                    otpEcho: reduxState.LoginProcessStatues.arbOTPEcho,
                    otpReference: reduxState.LoginProcessStatues.arbOTPRef,
                    consumerId: reduxState.UserDetails.consumerId
                })
                if (response.withError === true) {
                    setSubmitting(false);
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    reject();
                    return;
                } else {
                    setSubmitting(false);
                    resolve();
                    props.navigation.navigate('Auth_EnableBio');
                }
            } catch (e) {
                setSubmitting(false);
                dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'), e);
                reject();
            }
        })

    }, []);
    return (
        <View style={{flex: 1}}>
            <OTP close={close} onSubmit={onSubmit} title={t('authentication.arbVerification')}
                 message={t('authentication.messages.3')} submitting={submitting}/>
        </View>
    );
};
