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


type Props = {
    navigation: any,
    route: any,
};
export const Login_Passcode = (props: Props) => {
    const {t, i18n} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const [submitting, setSubmitting] = React.useState(false);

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

        });
    }, []);

    const close = () => {
        //if the user clicks on back we will redirect to login page
        props.navigation.navigate(PublicRoutes.AUTHENTICATION.REGISTRATION);
    };

    return (
        <View style={{flex: 1}}>
            <Passcode submitting={false} navigation={props.navigation} close={close}
                      message={t('authentication.messages.4')} onSubmit={onSubmit} route={props.route}
                      title={t('authentication.passcode')}/>
            <Loader visible={submitting}/>
        </View>
    );
};
