// @flow
import * as React from 'react';
import {View} from 'react-native';
import Passcode from '../../components/Passcode';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import SetUserDetails from '../../redux/redux.actions/setUserDetails';
import {
  LOGIN_STATUS,
  SetLoginStatus,
} from '../../redux/redux.actions/setLoginStatus';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {Loader} from '../../components/Loader';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';
import AsyncStorage from '@react-native-community/async-storage';
import {Util} from '../../util';
import {PrivateRoutes, PublicRoutes} from '../../routes/RoutesList';
import type {APIHeaderType} from '../../util/types';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import i18n from '../../i18next/i18n';

type Props = {
  navigation: any,
  route: any,
};
export const Lock_Card_Passcode = (props: Props) => {
  const {t, i18n} = useTranslation();
  const reduxState: ReducerTypes = useSelector((state) => state);
  const dispatch = useDispatch();
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  const onSubmit = React.useCallback(async (passcode) => {
    return new Promise(async (resolve, reject) => {
      setSubmitting(true);
      console.log('reduxState.UserDetails.consumerId');
      console.log(reduxState.UserDetails.consumerId);
      try {
        console.log(reduxState.UserDetails.consumerId);
        let consumerCode = await API.API_Calls.Authentication.consumerPrivilege(
          {
            password: passcode,
            userName: reduxState.UserDetails.poiNumber,
          },
        );

        if (consumerCode.withError === true) {
          dispatch(
            SetToast(API.getErrorMessage(consumerCode.errorCode), 'danger'),
          );
          reject();
          setSubmitting(false);
          return;
        } else {
          setSubmitting(false);
          //props.passed(true)
          callCancel();
        }
      } catch (e) {
        console.log('Parent catch');
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        reject();
        setSubmitting(false);
        return;
      }
    });
  }, []);

  const callCancel = () => {
    props.navigation.navigate(PrivateRoutes.CARDS.LOCK_CARD, {
      vPan: props.route.params.vPan,
      cardDetails: props.route.params.cardDetails,
    });
  };
  const close = () => {
    //if the user clicks on back we will redirect to login page
    props.navigation.goBack();
  };

  return (
    <View style={{flex: 1}}>
      <Passcode
        submitting={false}
        navigation={props.navigation}
        close={close}
        message={t('authentication.messages.4')}
        onSubmit={onSubmit}
        route={props.route}
        forgotPasswordVisable={false}
        forgotPasswordAction={() => {}}
        title={t('authentication.passcode')}
      />
      <Loader visible={submitting} />
    </View>
  );
};
