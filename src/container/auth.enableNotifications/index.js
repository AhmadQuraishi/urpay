// @flow
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import style from './style';
import {AppHeader} from "../../components/AppHeader";
import Icon from "../../components/Icons";
import Text from "../../components/Text";
import StandardButton from "../../components/Button";
import { useDispatch, useSelector } from "react-redux";
import {LOGIN_STATUS, SetLoginStatus} from "../../redux/redux.actions/setLoginStatus";
import {Pages_StepPage} from "../../components/Pages.stepPage";
import {useTranslation} from "react-i18next";
import { Util } from "../../util";
import API from "../../api";
import { SetToast } from "../../redux/redux.actions/setToast";
import type { ReducerTypes } from "../../redux/redux.reducers";

type Props = {};
export const Auth_EnableNotifications = (props: Props) => {
    const dispatch = useDispatch();
    const {t,i18n} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const skip = React.useCallback(() => {
        dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
    }, []);

    const enableNotifications = React.useCallback(async() => {
        try{
        const response = await API.API_Calls.ConsumerMng.updateProfileSettings({
            consumerId: reduxState.UserDetails.consumerId,
            showProfilePicture: reduxState.UserDetails.showProfilePic,
            showName: reduxState.UserDetails.showName,
            preferredLanguage: i18n.language.toUpperCase(),
            profilePicture: reduxState.UserDetails.profilePic,
            allowPushNotifications: true,
            allowQRPaymentBeforeLogin: reduxState.UserDetails.allowQRCodePaymentBeforeLogin,
        });
        if (response.withError === true) {
            dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        }
         else {
            await Util.SharedProcess.GetConsumerDetails(reduxState.UserDetails.consumerId);

        }
    } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));

    }
        dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
    }, []);
    return (
        <Pages_StepPage icon={'Animation_Notifications'} withSkip={true} skipText={'Skip'} close={skip}
                        title={t('general.allowNotifications')}
                        description={t('general.messages.4')}
                        actions={[{label: t('general.enable'), type: 'primary', style: {}, action: enableNotifications}]}/>
    );
};
