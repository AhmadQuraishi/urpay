// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {SetToast} from 'urpay/redux/redux.actions';
import API from '../../api';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import {TransactionDetails} from '../../components/TransactionDetails/transactionDetails';
import {PrivateRoutes} from '../../routes/RoutesList';
import {Util} from 'urpay/utils';
import {ActivityIndicator} from '../../components/ActivityIndicator';

type Props = {
  item: object,
};
export const SelaDetails = (props: Props) => {
  const [balance, setBalance] = React.useState(null);
  const [submitting, setSubmitting] = React.useState(true);
  const [myData, setMyData] = React.useState([]);
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const data = [];

  React.useEffect(() => {
    getQrDetails();
    const unsubscribe = navigation.addListener('focus', () => {
      getQrDetails();
    });
  }, []);

  const getQrDetails = async () => {
    try {
      const response = await API.API_Calls.Sela.getSelaQRDetails({
        qr_guid: props.selaQRGuid,
      });
      if (response.withError === true) {
        setSubmitting(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      setSubmitting(false);
      setBalance(response.balance);
      setMyData([
        {
          label: t('sela.messages.1'),
          value: Util.Functions.MoneyFormat(response.balance),
        },
        {
          label: '',
          value: '',
        },
      ]);
    } catch (e) {
      setSubmitting(false);
      console.error('getQrDetails', e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const deleteSelaQR = async (selaQRGuid) => {
    Util.Functions.Alert(
      `${t('sela.delete')}`,
      `${t('sela.messages.6')}`,
      'deleteActivity',
      `${t('sela.yes')}`,
      `${t('sela.cancel')}`,
      async (id, isSuccess) => {
        if (isSuccess) {
          try {
            const response = await API.API_Calls.Sela.deleteSelaQR({
              selaQRGuid: selaQRGuid,
            });
            if (response.withError === true) {
              dispatch(
                SetToast(API.getErrorMessage(response.errorCode), 'danger')
              );
              return;
            }
            props.getActivitiesList(0);
            dispatch(SetToast(t('sela.messages.8'), 'success'));
          } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
          }
        }
      }
    );
  };

  const goToTopUp = (selaQRGuid, balance) => {
    navigation.navigate(PrivateRoutes.DASHBOARD.TOPUP_SELA_CARD, {
      item: {selaQRGuid: selaQRGuid, balance: balance, goToList: true},
    });
  };

  const goToEdit = (selaQRGuid, selaQRAlias, balance) => {
    navigation.navigate(PrivateRoutes.DASHBOARD.ADD_SELA_CARD, {
      item: {
        selaQRGuid: selaQRGuid,
        selaQRAlias: selaQRAlias,
        balance: balance,
        isEdit: true,
      },
    });
  };

  const actions = [
    {
      key: 1,
      label: t('sela.topUp'),
      action: goToTopUp.bind(this, props.selaQRGuid, balance),
      icon: 'ArrowUpOverLine',
    },
    {
      key: 2,
      label: t('sela.edit'),
      action: goToEdit.bind(this, props.selaQRGuid, props.selaQRAlias, balance),
      icon: 'Edit',
    },
    {
      key: 3,
      label: t('sela.delete'),
      action: deleteSelaQR.bind(this, props.selaQRGuid), //props.deleteCard(props.item.selaQRGuid),
      icon: 'Cancel',
    },
  ];

  return (
    <>
      {submitting ? (
        <ActivityIndicator
          {...getTestId(
            'ActivityIndicator.ae7ad999-bf80-428f-a262-3baa41d88334'
          )}
        />
      ) : (
        <TransactionDetails
          {...getTestId(
            'TransactionDetails.635d2b03-6d1e-486b-8fbe-50c1446a3e18'
          )}
          actions={actions}
          data={myData}
          style={{marginTop: 20, flex: 1}}
        />
      )}
    </>
  );
};
