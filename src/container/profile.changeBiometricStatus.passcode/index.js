// @flow
import * as React from 'react';
import {View} from 'react-native';
import Passcode from '../../components/Passcode';
import {Util} from '../../util';
import {LOGIN_STATUS, SetLoginStatus} from '../../redux/redux.actions/setLoginStatus';
import {SetToast} from '../../redux/redux.actions/setToast';
import API from '../../api';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import AsyncStorage from '@react-native-community/async-storage';


type Props = {
    close: ()=>void,
};
export const Profile_ChangeBiometricStatus_Passcode = (props: Props) => {
    const {i18n} = useTranslation();
    const dispatch = useDispatch();
    const [submitting, setSubmitting] = React.useState(false);

    const onSubmit = React.useCallback(async (passcode) => {
        try {
            setSubmitting(true);
            await Util.SharedProcess.LoginProcess({passcode: passcode, lang: i18n.language});
            const consumerId = await AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.CONSUMER_ID);
            await Util.Functions.EnabledBio(consumerId, passcode);
            setSubmitting(false);
            dispatch(SetToast('Bio metric has been enabled', 'success'));
            props.close();
            return Promise.resolve();
        } catch (e) {
            setSubmitting(false);
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            return Promise.reject();
        }
    }, []);

    const close = () => {
        props.navigation.navigate('Login');
    };
    return (
        <View style={{flex: 1}}>
            <Passcode submitting={submitting} navigation={props.navigation} close={close}
                      message={'Please enter the value'} onSubmit={onSubmit} route={props.route}
                      title={'Passcode'}/>
        </View>
    );
};
