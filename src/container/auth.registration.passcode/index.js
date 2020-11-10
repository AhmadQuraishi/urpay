// @flow
import * as React from 'react';
import {View} from 'react-native';
import Passcode from "../../components/Passcode";
import {AppHeader} from "../../components/AppHeader";
import {useTranslation} from "react-i18next";
import {useDispatch, useSelector} from "react-redux";
import type {ReducerTypes} from "../../redux/redux.reducers";
import {SetLoginProcessDataAction} from "../../redux/redux.actions/loginProcessActions";


type Props = {};
export const Registration_Passcode = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();

    const onSubmit = React.useCallback(async (passcode) => {
        return new Promise((resolve, reject) => {
            try {
                dispatch(SetLoginProcessDataAction({passcode: passcode}));
                props.navigation.push('Registration_ConfirmPasscode');
            } catch (e) {
                console.log(e)
                reject();
            }
        })
    }, []);

    const close = () => {
        //if the user clicks on back we will redirect to login page
        props.navigation.navigate('Registration');
    }

    return (
        <View style={{flex: 1}}>
            <Passcode submitting={false} navigation={props.navigation} close={close}
                      message={t('authentication.messages.4')} onSubmit={onSubmit} route={props.route}
                      title={t('authentication.passcode')}/>
        </View>
    );
};
