// @flow
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import style from './style';
import {AppHeader} from "../../components/AppHeader";
import Icon from "../../components/Icons";
import Text from "../../components/Text";
import StandardButton from "../../components/Button";
import {useDispatch} from "react-redux";
import {LOGIN_STATUS, SetLoginStatus} from "../../redux/redux.actions/setLoginStatus";
import {Pages_StepPage} from "../../components/Pages.stepPage";
import {useTranslation} from "react-i18next";


type Props = {};
export const Auth_EnableNotifications = (props: Props) => {
    const dispatch = useDispatch();
    const {t} = useTranslation();

    const skip = React.useCallback(() => {
        dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
    }, []);

    const enableNotifications = React.useCallback(() => {
        dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
    }, []);
    return (
        <Pages_StepPage icon={'Animation_Notifications'} withSkip={true} skipText={'Skip'} close={skip}
                        title={t('general.allowNotifications')}
                        description={t('general.messages.4')}
                        actions={[{label: t('general.enable'), type: 'primary', style: {}, action: enableNotifications}]}/>
    );
};
