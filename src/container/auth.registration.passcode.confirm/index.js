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

                const response: { body: ConsumerOnBoardingResType } & APIResponseType = await API.API_Calls.Authentication.consumerOnBoarding({
                    OTPRefrence: reduxState.LoginProcessStatues.otpRef,
                    passCode: reduxState.LoginProcessStatues.passcode,
                    mobileNumber: reduxState.LoginProcessStatues.mobile,
                    poiNum: reduxState.LoginProcessStatues.poiNumber
                })

                setSubmitting(false);

                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
                    return;
                } else {
                    console.log('xxxx', response.body);
                    dispatch(SetUserDetails({
                        consumerId: response.body.consumerId,
                        wallets: [{
                            id: response.body.walletNum,
                            tier: response.body.walletTier,
                            type: Util.Constants.WALLET_TYPES_CONSUMER
                        }]
                    }));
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
