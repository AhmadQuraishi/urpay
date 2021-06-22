// @flow
import * as React from 'react';
import {AppState, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import NetInfo from '@react-native-community/netinfo';
import Text from './components/Text';
import {AppStyles} from './App.style';
import type {ReducerTypes} from './redux/redux.reducers';
import {Util} from './util';
import SetUserDetails from './redux/redux.actions/setUserDetails';
import {SetInternetConnectionStatus} from './redux/redux.actions/setInternetConnectionStatus';

type Props = {};
/**
 * this component will be called once the application start
 * @param props
 * @returns {JSX.Element}
 * @constructor
 */
export const OnStart = (props: Props) => {
  const reduxState: ReducerTypes = useSelector((state) => state);
  const dispatch = useDispatch();
  const [
    isInternetConnectDisabled,
    setIsInternetConnectionDisabled,
  ] = React.useState(false);
  const appState = React.useRef(AppState.currentState);

  React.useEffect(() => {
    let pushNotificationVar;

    Util.Functions.CheckNotificationPermission(false)
      .then(({enabled, isFirstTime}) => {
        if (enabled === true) {
          // Util.Functions.ReadNotificationMessages();
          dispatch(
            SetUserDetails({
              isNotificationAlertShowing: false,
              isNotificationsAllowed: true,
            }),
          );
        } else {
          dispatch(
            SetUserDetails({
              isNotificationAlertShowing: true,
              isNotificationsAllowed: false,
            }),
          );
        }
      })
      .catch((e) => {
        console.log(e);
      });

    // check internet connection
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsInternetConnectionDisabled(state.isInternetReachable);
    });

    return unsubscribe;
  }, []);

  /**
   * used to unsubscribe from FCM notification
   */
  React.useEffect(() => {
    return Util.Functions.notificationHandler;
  }, [Util.Functions.notificationHandler]);

  return (
    <View style={{flex: 1}}>
      {isInternetConnectDisabled === false && (
        <View
          style={{
            width: '100%',
            height: AppStyles.header_height,
            backgroundColor: AppStyles.secondary_color_3,
            justifyContent: 'flex-end',
            alignItems: 'center',
            paddingBottom: 10,
            paddingHorizontal: 20,
          }}>
          <Text size={5} color={AppStyles.base_color_10} weight={'bold'}>
            No Internet Connection
          </Text>
        </View>
      )}
      {props.children}
    </View>
  );
};
