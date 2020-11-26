// @flow
import * as React from 'react';
import {View} from 'react-native';
import API from '../../api';
import Passcode from "../../components/Passcode";
import type {ReducerTypes} from "../../redux/redux.reducers";
import {useDispatch, useSelector} from "react-redux";
import type {APIResponseType, ConsumerOnBoardingResType, LoginResType} from "../../api/_types";
import {SetToast} from "../../redux/redux.actions/setToast";
import {LOGIN_STATUS, SetLoginStatus} from "../../redux/redux.actions/setLoginStatus";
import SetUserDetails from "../../redux/redux.actions/setUserDetails";
import AsyncStorage from "@react-native-community/async-storage";
import {Util} from "../../util";
import {SetLoginProcessDataAction} from "../../redux/redux.actions/loginProcessActions";
import UserDetails from "../../redux/redux.reducers/userDetails";


type Props = {};
export const Registration_ConfirmPasscode = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const [submitting, setSubmitting] = React.useState(false);

    const onSubmit = React.useCallback(async (passcode) => {
        return new Promise(async (resolve, reject) => {
            try {
                //validate passcode if match the original passcode
                if (passcode !== reduxState.LoginProcessStatues.passcode) {
                    reject();
                    return;
                }

                //call consumer on boarding to create the user
                const response = await API.API_Calls.Authentication.consumerOnBoarding({
                    OTPRefrence: reduxState.LoginProcessStatues.otpRef,
                    passCode: reduxState.LoginProcessStatues.passcode,
                    mobileNumber: reduxState.LoginProcessStatues.mobile,
                    poiNum: reduxState.LoginProcessStatues.poiNumber
                })


                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
                    //stop loader
                    setSubmitting(false);
                    return;
                } else {
                    //set user details in redux state
                    dispatch(SetUserDetails({
                        consumerId: response.body.consumerId,
                        userId: reduxState.LoginProcessStatues.poiNumber,
                        mobile: reduxState.LoginProcessStatues.mobile,
                        wallets: [{
                            id: response.body.walletNum,
                            tier: response.body.walletTier,
                            type: Util.Constants.WALLET_TYPES.CONSUMER
                        }]
                    }));

                    //store security key , device token & set IsDeviceLoggedIn as true in async storage
                    await Util.SharedProcess.SaveLoggedInUserInLocalStorage(response.body.securityToken, response.body.deviceToken, 'true', {
                        en: "",
                        ar: ""
                    }, response.body.consumerId);

                    //set device id in login process state to be used in biometric linking
                    dispatch(SetLoginProcessDataAction({deviceId: response.body.deviceToken}));
                    props.navigation.navigate('Registration_SelectVerificationType');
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
        props.navigation.goBack();
    }
    return (
        <View style={{flex: 1}}>
            <Passcode submitting={submitting} navigation={props.navigation} close={close}
                      message={'Please enter the value'} onSubmit={onSubmit} route={props.route}
                      title={'CONFIRM PASSCODE'}/>
        </View>
    );
};
