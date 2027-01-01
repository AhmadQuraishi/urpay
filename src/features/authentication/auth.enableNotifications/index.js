// @flow

import getTestId from 'src/util/getTestId';
import * as React from 'react';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';

import {Pages_StepPage} from 'urpay/components';
import {Util} from 'urpay/utils';
import {
  LOGIN_STATUS,
  SetLoginStatus,
  setNotificationAlert,
} from 'src/redux/redux.actions';

export const Auth_EnableNotifications = () => {
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const [isNotificationAllowed, setIsNotificationAllowed] =
    React.useState(null);
  const contentDate = React.useRef<{
    title: string,
    description: string,
    actionLabel: string,
  }>({});

  React.useEffect(() => {
    Util.Functions.CheckNotificationPermission(false)
      .then(({enabled}) => {
        if (enabled) {
          contentDate.current = {
            title: t('general.notifications'),
            description: t('general.messages.19'),
            actionLabel: t('general.ok'),
          };
          setIsNotificationAllowed(true);
          dispatch(
            setNotificationAlert({
              isNotificationAlertShowing: false,
              isNotificationsAllowed: true,
            })
          );
        } else {
          contentDate.current = {
            title: t('general.allowNotifications'),
            description: t('general.messages.4'),
            actionLabel: t('general.enable'),
          };
          setIsNotificationAllowed(false);
          dispatch(
            setNotificationAlert({
              isNotificationAlertShowing: true,
              isNotificationsAllowed: false,
            })
          );
        }
      })
      .catch((e) => {
        console.error(e);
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
      const {enabled, isFirstTime} =
        await Util.Functions.CheckNotificationPermission(true);
      if (enabled) {
        dispatch(
          setNotificationAlert({
            isNotificationAlertShowing: false,
            isNotificationAllowed: true,
          })
        );
        await Util.Functions.ReadNotificationMessages();
        dispatch(
          setNotificationAlert({
            isNotificationAlertShowing: true,
            isNotificationAllowed: false,
          })
        );
      }
      dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
    }
  };

  return (
    <Pages_StepPage
      {...getTestId('Pages_StepPage.38dce83c-4913-4b55-86ff-38b501073bc4')}
      headerIcon={'Verification'}
      icon={'Animation_Notifications'}
      withSkip={isNotificationAllowed === false}
      skipText={t('general.skip')}
      close={skip}
      title={contentDate.current.title}
      description={contentDate.current.description}
      isLoadingContent={isNotificationAllowed === null}
      actions={[
        {
          label: contentDate.current.actionLabel,
          type: 'primary',
          style: {},
          action: enableNotifications,
        },
      ]}
    />
  );
};
