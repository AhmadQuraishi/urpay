// @flow
import * as React from 'react';
import {View} from 'react-native';
import Passcode from "../../components/Passcode";
import {useTranslation} from "react-i18next";
import {useDispatch, useSelector} from "react-redux";
import type {APIResponseType, LoginResType} from "../../api/_types";
import API from "../../api";
import {SetToast} from "../../redux/redux.actions/setToast";
import SetUserDetails from "../../redux/redux.actions/setUserDetails";
import {LOGIN_STATUS, SetLoginStatus} from "../../redux/redux.actions/setLoginStatus";
import AsyncStorage from "@react-native-community/async-storage";
import type {ReducerTypes} from "../../redux/redux.reducers";
import {Loader} from "../../components/Loader";


type Props = {};
export const Login_Passcode = (props: Props) => {
    const {t} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const [submitting, setSubmitting] = React.useState(false);

    const onSubmit = React.useCallback(async (passcode) => {
        return new Promise(async (resolve, reject) => {
            try {
                setSubmitting(true);
                const response: { body: LoginResType } & APIResponseType = await API.API_Calls.Authentication.login({
                    otpToken: reduxState.LoginProcessStatues.otpRef,
                    mobileNumber: reduxState.LoginProcessStatues.mobile,
                    passCode: passcode,
                    poiNum: reduxState.LoginProcessStatues.poiNumber
                })
                setSubmitting(false);

                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
                    return;
                } else {
                    dispatch(SetUserDetails({
                        consumerId: response.body.consumerId,
                        consumerName: response.body.consumerName,
                        consumerStatus: response.body.consumerStatus,
                        IdExpiryStatus: response.body.idExpiryStatus,
                        IdValidationStatus: response.body.idValidationStatus,
                        kycDate: response.body.kycDate,
                        kycStatus: response.body.kycStatus,
                        mobile: response.body.mobileNumber,
                        userId: response.body.userId,
                        wallets: response.body.wallets.map(wallet => ({
                            id: wallet.walletNumber,
                            type: wallet.walletType,
                            tier: wallet.walletTier
                        }))
                    }));
                    //this will let us login to the dashboard
                    dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
                    //todo check what we have to store after login
                    // await Promise.all([
                    //     AsyncStorage.setItem('mobile', response.body.mobileNumber),
                    //     AsyncStorage.setItem('name', response.body.consumerName),
                    //     AsyncStorage.setItem('img', img),
                    // ])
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
