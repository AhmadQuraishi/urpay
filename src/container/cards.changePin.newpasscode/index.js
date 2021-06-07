// @flow
import * as React from 'react';
import {View} from 'react-native';
import Passcode from '../../components/Passcode';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';
import {Util} from '../../util';
import {SetToast} from '../../redux/redux.actions/setToast';
import {LOGIN_STATUS} from '../../redux/redux.actions/setLoginStatus';
import {PrivateRoutes} from '../../routes/RoutesList';
import {
  SetNewPinAction,
  SetVPanAction,
} from '../../redux/redux.actions/setCardsFlow';

type Props = {};
export const Change_PinCode_NEW_Passcode = (props: Props) => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const reduxState: ReducerTypes = useSelector((state) => state);

  const onSubmit = React.useCallback(async (passcode) => {
    return new Promise((resolve, reject) => {
      try {
        if (Util.Functions.PasscodeValidation(passcode) === false) {
          reject();
          dispatch(SetToast(t('authentication.messages.21'), 'warning'));
          return;
        }
        dispatch(SetNewPinAction(passcode));

        props.navigation.push(PrivateRoutes.CARDS.CHANGE_PIN_PASSCODE_CONFIRM, {
          cardDetails: props.route.params.cardDetails,
        });
      } catch (e) {
        console.log(e);
        reject();
      }
    });
  }, []);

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
        message={t('cards.messages.2')}
        onSubmit={onSubmit}
        route={props.route}
        title={t('cards.newPinCode')}
      />
    </View>
  );
};
