// @flow
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import style from './style';
import {AppHeader} from '../../components/AppHeader';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import StandardButton from '../../components/Button';
import {useDispatch, useSelector} from 'react-redux';
import {LOGIN_STATUS, SetLoginStatus} from '../../redux/redux.actions/setLoginStatus';
import {Pages_StepPage} from '../../components/Pages.stepPage';
import {useTranslation} from 'react-i18next';
import {Util} from '../../util';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import type {ReducerTypes} from '../../redux/redux.reducers';
import SetUserDetails from '../../redux/redux.actions/setUserDetails';

type Props = {};
export const Auth_EnableNotifications = (props: Props) => {
    const dispatch = useDispatch();
    const {t, i18n} = useTranslation();
    const [isNotificationAllowed, setIsNotificationAllowed] = React.useState(null);
    const reduxState: ReducerTypes = useSelector(state => state);
    const contentDate = React.useRef<{ title: string, description: string, actionLabel: string }>({});


    React.useEffect(() => {
        Util.Functions.CheckNotificationPermission(false)
            .then(({enabled,isFistTime}) => {
                if (enabled) {
                    contentDate.current = {
                        title: t('general.notifications'),
                        description: t('general.messages.19'),
                        actionLabel: t('general.ok'),
                    };
                    setIsNotificationAllowed(true);
                    dispatch(SetUserDetails({isNotificationAlertShowing: false, isNotificationsAllowed: true}));
                } else {
                    contentDate.current = {
                        title: t('general.allowNotifications'),
                        description: t('general.messages.4'),
                        actionLabel: t('general.enable'),
                    };
                    setIsNotificationAllowed(false);
                    dispatch(SetUserDetails({isNotificationAlertShowing: true, isNotificationsAllowed: false}));
                }
            })
            .catch(e => {
                console.log(e);
            });
    }, []);



    const skip = React.useCallback(() => {
        dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
    }, []);

    const enableNotifications = async () => {
        //that means we don't have to do anything we just have to continue
        if (isNotificationAllowed === true) {
            dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
        } else {
            //we have to ask the user to allow  the notification
            const {enabled, isFirstTime} = await Util.Functions.CheckNotificationPermission(true);
            if (enabled) {
                dispatch(SetUserDetails({isNotificationAlertShowing: false, isNotificationAllowed: true}));
                Util.Functions.ReadNotificationMessages();
            } else {
                dispatch(SetUserDetails({isNotificationAlertShowing: true, isNotificationAllowed: false}));
            }
            dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
        }

    };


    return (
        <Pages_StepPage icon={'Animation_Notifications'} withSkip={isNotificationAllowed === false} skipText={'Skip'}
                        close={skip}
                        title={contentDate.current.title}
                        description={contentDate.current.description}
                        isLoadingContent={isNotificationAllowed === null}
                        actions={[{
                            label: contentDate.current.actionLabel,
                            type: 'primary',
                            style: {},
                            action: enableNotifications,
                        }]}/>
    );
};
