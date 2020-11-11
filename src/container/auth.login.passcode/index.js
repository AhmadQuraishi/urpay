// @flow
import * as React from 'react';
import {View} from 'react-native';
import Passcode from "../../components/Passcode";
import {useTranslation} from "react-i18next";
import {useDispatch, useSelector} from "react-redux";
import API from "../../api";
import {SetToast} from "../../redux/redux.actions/setToast";
import SetUserDetails from "../../redux/redux.actions/setUserDetails";
import {LOGIN_STATUS, SetLoginStatus} from "../../redux/redux.actions/setLoginStatus";
import type {ReducerTypes} from "../../redux/redux.reducers";
import {Loader} from "../../components/Loader";
import {SetLoginProcessDataAction} from "../../redux/redux.actions/loginProcessActions";
import AsyncStorage from "@react-native-community/async-storage";
import {Util} from "../../util";


type Props = {
    navigation: any,
    route: any,
};
export const Login_Passcode = (props: Props) => {
    const {t} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const [submitting, setSubmitting] = React.useState(false);

    const onSubmit = React.useCallback(async (passcode) => {
        return new Promise(async (resolve, reject) => {
            try {
                setSubmitting(true);

                const resp = await API.API_Calls.Authentication.login({
                    otpToken: reduxState.LoginProcessStatues.otpRef,
                    mobileNumber: reduxState.LoginProcessStatues.mobile,
                    passCode: passcode,
                    poiNum: reduxState.LoginProcessStatues.poiNumber
                })
                setSubmitting(false);

                if (resp.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(resp.errorCode), "danger"));
                    return;
                } else {
                    dispatch(SetUserDetails({
                        consumerId: resp.body.consumerId,
                        consumerName: resp.body.consumerName,
                        consumerStatus: resp.body.consumerStatus,
                        IdExpiryStatus: resp.body.idExpiryStatus,
                        IdValidationStatus: resp.body.idValidationStatus,
                        kycDate: resp.body.kycDate,
                        kycStatus: resp.body.kycStatus,
                        mobile: resp.body.mobileNumber,
                        userId: resp.body.userId,
                        wallets: resp.body.wallets.map(wallet => ({
                            id: wallet.id,
                            type: wallet.type,
                            tier: wallet.tier
                        }))
                    }));
                    dispatch(SetLoginProcessDataAction({deviceId: resp.body.deviceToken, passcode: passcode}))

                    //store security key , device token & set IsDeviceLoggedIn as true in async storage
                    await Promise.all([
                        AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.SECURITY_TOKEN, resp.body.securityToken),
                        AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.DEVICE_TOKEN, resp.body.deviceToken),
                        AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.IS_LOGGED_IN, "true")
                    ]);
                    //navigate to
                    props.navigation.navigate('Auth_EnableBio');
                }
                resolve();
            } catch (e) {
                setSubmitting(false);
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                reject();
            }
        })
    }, []);

    const close = () => {
        //if the user clicks on back we will redirect to login page
        props.navigation.navigate('Login');
    }

    return (
        <View style={{flex: 1}}>
            <Passcode submitting={false} navigation={props.navigation} close={close}
                      message={t('authentication.messages.4')} onSubmit={onSubmit} route={props.route}
                      title={t('authentication.passcode')}/>
            <Loader visible={submitting}/>
        </View>
    );
};
