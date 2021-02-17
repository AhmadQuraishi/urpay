// @flow
import * as React from 'react';
import {View} from 'react-native';
import API from '../../api';
import Passcode from '../../components/Passcode';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import type {APIResponseType, ConsumerOnBoardingResType, LoginResType} from '../../api/_types';
import {SetToast} from '../../redux/redux.actions/setToast';
import {LOGIN_STATUS, SetLoginStatus} from '../../redux/redux.actions/setLoginStatus';
import SetUserDetails from '../../redux/redux.actions/setUserDetails';
import AsyncStorage from '@react-native-community/async-storage';
import {Util} from '../../util';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';
import i18n from '../../i18next/i18n';
import {useTranslation} from 'react-i18next';


type Props = {};
export const ForgotPasscode_ConfirmPasscode = (props: Props) => {
    const {t, i18n} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const [submitting, setSubmitting] = React.useState(false);


    const toLogin = React.useCallback(async (passcode) => {
        let loginStatus
        if(reduxState.LoginStatus===LOGIN_STATUS.DEVICE_LOGGED_IN){
            loginStatus=true
        }
        else{
            loginStatus= false
        }
        return new Promise(async (resolve, reject) => {

            try {
                var registerDeviceResponse = await API.API_Calls.Authentication.consumerRegisterDevice({
                    passcode: passcode,
                    mobile: reduxState.LoginProcessStatues.mobile,
                    poiNum: reduxState.LoginProcessStatues.poiNumber,
                });

                if (registerDeviceResponse.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(registerDeviceResponse.errorCode), 'danger'));
                    setSubmitting(false);
                    reject();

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
                if(loginStatus){
                 return   props.navigation.navigate('Dashboard');
                }
                const isBioSupported = await Util.Functions.IsDeviceSupportBio();
                if (isBioSupported) {
                    return props.navigation.navigate('Auth_EnableBio');
                } else {
                   return props.navigation.navigate('Auth_EnableNotification');
                }
                resolve();
            } catch (e) {
                reject();
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                props.navigation.navigate('Login');

                setSubmitting(false);

            }

        });
    }, []);


    const onSubmit = React.useCallback(async (passcode) => {
        return new Promise(async (resolve, reject) => {
            try {
                setSubmitting(true);
                //validate passcode if match the original passcode
                if (passcode !== reduxState.LoginProcessStatues.passcode) {
                    dispatch(SetToast(t('authentication.messages.22'), 'warning'));
                    setSubmitting(false);
                    reject();

                    return;
                }


                const response = await API.API_Calls.Authentication.changeConsumerPasscode({
                    action: 'reset',
                    newPasscode: passcode,
                    userName: reduxState.LoginProcessStatues.poiNumber,
                });

                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    //stop loader
                    setSubmitting(false);
                    return;
                } else {
                    dispatch(SetToast('Password Successfully Updated', 'success'));
                    await toLogin(passcode);
                }
            } catch (e) {
                setSubmitting(false);
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));

            }


        });
    }, []);

    const close = () => {
        props.navigation.goBack();
    };
    return (
        <View style={{flex: 1}}>
            <Passcode submitting={submitting} navigation={props.navigation} close={close}
                      message={'Please enter the value'} onSubmit={onSubmit} route={props.route}
                      title={'Conform New Password'}/>
        </View>
    );
};
