// @flow
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from "react-i18next";
import {useDispatch, useSelector} from "react-redux";
import API from '../../api';
import OTP from "../../components/OTP";
import {Loader} from "../../components/Loader";
import {SetToast} from "../../redux/redux.actions/setToast";
import {Reducer} from "redux";
import type {ReducerTypes} from "../../redux/redux.reducers";
import {Login} from "../auth.login";
import {SetLoginProcessDataAction} from "../../redux/redux.actions/loginProcessActions";


type Props = {};
export const Login_OTP = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);


    const [submitting, setSubmitting] = React.useState(false);


    const onSubmit = React.useCallback((OTP) => {
        return new Promise(async (resolve, reject) => {
            try {
                setSubmitting(true);
                //call OTP API
                await API.API_Calls.Authentication.validateOTP({
                    purpose: 'Testing',
                    mobileNumber: reduxState.LoginProcessStatues.mobile,
                    otp: OTP,
                    otpRef: reduxState.LoginProcessStatues.otpRef
                })
                setSubmitting(false);
                resolve();

                //set OTP in reducer
                dispatch(SetLoginProcessDataAction({otp: OTP}))
                props.navigation.navigate('Login_Passcode');
            } catch (e) {
                setSubmitting(false);
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                reject();
            }
        })
    }, []);

    const goBack = React.useCallback(() => {
        props.navigation.goBack();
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
