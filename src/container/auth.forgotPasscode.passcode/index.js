// @flow
import * as React from 'react';
import {View} from 'react-native';
import Passcode from '../../components/Passcode';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';
import {Util} from '../../util';
import {SetToast} from '../../redux/redux.actions/setToast';
import { LOGIN_STATUS } from "../../redux/redux.actions/setLoginStatus";


type Props = {};
export const ForgotPasscode_Passcode = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);
    const onSubmit = React.useCallback(async (passcode) => {
        return new Promise((resolve, reject) => {
            try {
                if (Util.Functions.PasscodeValidation(passcode) === false) {
                    reject();
                    dispatch(SetToast(t('authentication.messages.21'), 'warning'));
                    return;
                }
                dispatch(SetLoginProcessDataAction({passcode: passcode}));
                props.navigation.push('ForgotPasscode_ConfirmPasscode');
            } catch (e) {
                console.log(e);
                reject();
            }
        });
    }, []);

    const close = () => {
        //if the user clicks on back we will redirect to login page
        if(reduxState.LoginStatus===LOGIN_STATUS.DEVICE_LOGGED_IN){
           return props.navigation.navigate('LoginWithCamera')
        }
        return props.navigation.navigate('Registration');
    };

    return (
        <View style={{flex: 1}}>
            <Passcode submitting={false} navigation={props.navigation} close={close}
                      message={t('authentication.messages.4')} onSubmit={onSubmit} route={props.route}
                      title={t('authentication.messages.23')}/>
        </View>
    );
};
