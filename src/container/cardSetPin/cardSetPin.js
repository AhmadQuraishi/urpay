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
import {
  SetNewPinAction,
  SetOldPinAction,
} from '../../redux/redux.actions/setCardsFlow';
import {PrivateRoutes} from '../../routes/RoutesList';

type Props = {};
export const Card_Set_PinCode = (props: Props) => {
  const {t, i18n} = useTranslation();
  const reduxState: ReducerTypes = useSelector((state) => state);
  const dispatch = useDispatch();

  const onSubmit = React.useCallback(async (pinCode) => {
    //compare old to entered

    return new Promise((resolve, reject) => {
      try {
        if (Util.Functions.PasscodeValidation(pinCode) === false) {
          reject();
          dispatch(SetToast(t('authentication.messages.21'), 'warning'));
          return;
        }
        dispatch(SetNewPinAction(pinCode));
        props.navigation.navigate(PrivateRoutes.CARDS.CARD_SET_PIN_CONFIRM, {
          cardDetails: props.route.params.cardDetails,
        });
      } catch (e) {
        console.log(e);
        reject();
      }
    });
    //_______________________
  }, []);

  const close = () => {
    props.navigation.goBack();
  };

  return (
    <View style={{flex: 1}}>
      <Passcode
        submitting={false}
        navigation={props.navigation}
        close={close}
        message={t('cards.messages.22')}
        onSubmit={onSubmit}
        route={props.route}
        title={t('cards.cardPinCode')}
      />
    </View>
  );
};
