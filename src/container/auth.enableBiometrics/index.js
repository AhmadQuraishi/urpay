// @flow
import * as React from 'react';
import * as Keychain from 'react-native-keychain';
import AsyncStorage from '@react-native-community/async-storage';
import {useDispatch, useSelector} from 'react-redux';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import SetUserDetails from '../../redux/redux.actions/setUserDetails';
import {Pages_StepPage} from '../../components/Pages.stepPage';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useTranslation} from 'react-i18next';
import {Util} from '../../util';


type Props = {};
export const Auth_EnableBiometrics = (props: Props) => {
    const dispatch = useDispatch();
    const {t} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const [enablingBio, setEnablingBio] = React.useState(false);


    const skip = React.useCallback(async () => {
        try {
            props.navigation.push('Auth_EnableNotification');
        } catch (e) {
            console.log(e);
        }
    }, []);

    const enableBio = React.useCallback(async () => {

        //enable bio
        try {
            setEnablingBio(true);
            const consumerId = reduxState.UserDetails.consumerId;
            const passcode = reduxState.LoginProcessStatues.passcode;
            //enable biometric
            await Util.Functions.EnabledBio(consumerId, passcode);
            setEnablingBio(false);
            props.navigation.push('Auth_EnableNotification');
        } catch (e) {
            console.log(e);
            setEnablingBio(false);
            dispatch(SetToast(API.getErrorMessage(e.errorCode), e));
        }
    }, []);
    return (
        <Pages_StepPage icon={'Animation_Fingerprint'} withSkip={true} skipText={'Skip'} close={skip}
                        title={t('general.enableBiometric')}
                        description={t('general.messages.2')}
                        actions={[{
                            label: t('general.enable'),
                            type: 'primary',
                            loading: enablingBio,
                            disabled: enablingBio,
                            style: {},
                            action: enableBio,
                        }]}/>
    );
};
