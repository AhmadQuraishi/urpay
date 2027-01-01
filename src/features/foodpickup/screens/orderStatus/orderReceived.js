import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import { View, DeviceEventEmitter } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';

import API from 'src/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { Util } from 'urpay/utils';
import Button from 'src/components/ButtonV2';

type Props = {
  orderId: number,
  disabled?: boolean,
};
export const OrderReceived = ({ orderId, disabled }: Props): React.Node => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [orderReceivedFlag, setOrderReceivedFlag] = React.useState();

  const [orderReceivedDisabled, setOrderReceivedDisabled] =
    React.useState(false);

  React.useEffect(() => {}, []);

  const received = async () => {
    setOrderReceivedDisabled(true);
    try {
      const config = await API.API_Calls.NGO.userOrderReceived({
        orderId: orderId,
      });
      if (config.withError === true) {
        dispatch(SetToast(API.getErrorMessage(config.errorCode), 'danger'));
      } else {
        DeviceEventEmitter.emit(
          Util.Constants.EVENTS_LIST.FOOD_ORDER_STATUS_CHANGED
        );
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  return (
    <>
      <View
        {...getTestId('View.a13028d7-1494-425a-a43d-534f50fbaeed')}
        style={[
          {
            paddingHorizontal: 20,
            marginBottom: 10,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-around',
          },
        ]}
      >
        <Button
          style={{ marginTop: 5, marginBottom: 30 }}
          label={t('foodPickup.orders.receivedOrder')}
          action={received}
          disabled={disabled || orderReceivedDisabled}
        />
      </View>
    </>
  );
};
