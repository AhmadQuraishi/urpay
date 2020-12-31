// @flow
import * as React from 'react';
import {View} from 'react-native';
import Passcode from '../../components/Passcode';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {LOGIN_STATUS, SetLoginStatus} from '../../redux/redux.actions/setLoginStatus';
import {useDispatch} from 'react-redux';
import {Util} from '../../util';
import {useTranslation} from 'react-i18next';
import CustomToast from '../../components/customToast';


type Props = {
    close: ()=>void,
};
export const Login_WithCamera_Passcode = (props: Props) => {
    const {t, i18n} = useTranslation();
    const [submitting, setSubmitting] = React.useState(false);
    const dispatch = useDispatch();

    const onSubmit = React.useCallback(async (passcode) => {
        return new Promise(async (resolve, reject) => {
            try {
                setSubmitting(true);
                await Util.SharedProcess.LoginProcess({passcode: passcode, lang: i18n.language});
                setSubmitting(false);
                dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
            } catch (e) {
                setSubmitting(false);
                reject();
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger', false));
            }
        });
    }, []);

    const close = () => {
        props.close();
    };
    return (
        <View style={{flex: 1}}>
            <CustomToast isParent={false}>
                <Passcode submitting={submitting} navigation={{}} close={close}
                          message={t('authentication.messages.4')} onSubmit={onSubmit} route={{}}
                          title={t('authentication.passcode')}/>
            </CustomToast>
        </View>
    );
};
