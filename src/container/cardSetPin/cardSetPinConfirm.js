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
import {SetOldPinAction} from '../../redux/redux.actions/setCardsFlow';
import {PrivateRoutes} from '../../routes/RoutesList';

type Props = {};
export const Card_Set_PinCode_Confirm = (props: Props) => {
  const {t, i18n} = useTranslation();
  const reduxState: ReducerTypes = useSelector((state) => state);
  const dispatch = useDispatch();

  const onSubmit = React.useCallback(async (confirmPinCode) => {
    //compare old to entered

    return new Promise((resolve, reject) => {
      try {
        reduxState.CardsFlow.newPinCode;
        if (reduxState.CardsFlow.newPinCode === confirmPinCode) {
          props.navigation.navigate(PrivateRoutes.CARDS.CHANGE_PIN_OTP, {
            cardDetails: props.route.params.cardDetails,
          });
        } else {
          reject();
          dispatch(SetToast(t('cards.messages.20'), 'warning'));
        }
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
        message={t('cards.messages.23')}
        onSubmit={onSubmit}
        route={props.route}
        title={t('cards.cardPinCodeConfirm')}
      />
    </View>
  );
};
