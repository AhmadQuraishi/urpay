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

type Props = {
  navigation: any,
  route: any,
};
export const Cancel_Card_Passcode = (props: Props) => {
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
          console.log('BODY: ', consumerCode.body);
          API.setHeaderData({
            xPrivilegeToken: consumerCode.body.xPrivilegeToken,
          });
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

  const callCancel = async () => {
    let cardType;
    if (
      props.route.params.cardDetails.cardDetailsList[0].cardProduct
        .productCode === '0002'
    ) {
      cardType = 'PREPAID';
    } else {
      cardType = 'MULTICURR';
    }

    try {
      const response = await API.API_Calls.Cards.cardCancel({
        UserId: reduxState.UserDetails.consumerId,
        CustomerId: reduxState.UserDetails.consumerId,
        CardType: cardType,
        VPAN: props.route.params.vPan,
        CancelationReason: props.route.params.CancelationReason,
      });

      console.log('WE REACHED AFTER TH API OF CANCELLATION');

      if (response.withError === true) {
        if (response.errorCode === 'E000203') {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          console.log(
            'WE REACHED AFTER TH API OF CANCELLATION BUT WITH AN ERROR',
          );
          setSubmitting(false);
        } else {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          console.log(
            'WE REACHED AFTER TH API OF CANCELLATION BUT WITH AN ERROR',
          );
          setSubmitting(false);
          return;
        }
      } else {
        dispatch(
          SetToast('Your card has been canceled successfully', 'success'),
        );
        setSubmitting(false);
        props.navigation.reset({
          index: 0,
          routes: [{name: PrivateRoutes.CARDS.CARDS_LIST}],
        });
      }
    } catch (e) {
      setSubmitting(false);
      console.log('first catch');
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));

      return;
    }
  };
  const close = () => {
    //if the user clicks on back we will redirect to login page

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
