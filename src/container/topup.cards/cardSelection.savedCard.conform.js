// @flow
import * as React from 'react';
import {DeviceEventEmitter, View} from 'react-native';
import style from './cardSelection.savedCard.conform.style';
import {Topup_CardsContext} from './index';
import type {Topup_CardsContextType} from './index.type';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import {TopupOptionsContext} from '../topup.options';
import type {TopupOptionsContextType} from '../topup.options/index.type';
import {TxnConfirmationCalculations} from '../../components/TxnConfirmationCalculations';
import {ConfirmSlider} from '../../components/ConfirmSlider';
import {Button_Icon} from '../../components/Button.Icon';
import {Util} from '../../util';
import Button from '../../components/Button';
import Card from '../../components/Card';

type Props = {};
export const _SaveCardConfirmation = (props: Props): * => {
  const topupOptionContextState: TopupOptionsContextType =
    React.useContext(TopupOptionsContext);
  const topup_CardsContextState: Topup_CardsContextType =
    React.useContext(Topup_CardsContext);
  React.useEffect(() => {
    const eventListener = DeviceEventEmitter.addListener('eventKey', onCancel);
    return () => {
      eventListener.remove();
    };
  }, []);
  const onCancel = () => {
    console.log('CANCEL');
    topup_CardsContextState.cardManage.setCardPage('addNewCard');
  };

  return (
    <>
      <Card>
        <TxnConfirmationCalculations
          childrenPosition={'after'}
          data={[
            {
              label: 'CardHolder Name',
              value: props.cardInfo.current.cardHolderName,
              type: 'normal',
            },
            {
              label: 'Card Number',
              value: props.cardInfo.current.cardNum,
              type: 'normal',
            },
            {
              label: 'Expiry Date',
              value: props.cardInfo.current.expiryDate,
              type: 'normal',
            },
            {
              label: 'Amount',
              value: topupOptionContextState?.amt,
              type: 'amount',
            },
            {
              label: 'Fees',
              value:
                topup_CardsContextState?.cardManage.validation.validationData
                  .fees,
              type: 'amount',
            },
            {
              label: 'Vat',
              value:
                topup_CardsContextState?.cardManage.validation.validationData
                  .vat,
              type: 'amount',
            },
            {
              label: 'Total',
              value:
                topup_CardsContextState?.cardManage.validation.validationData
                  .total,
              type: 'amount',
              isTotal: true,
            },
          ]}
          onCancel={onCancel}></TxnConfirmationCalculations>
      </Card>
      <ConfirmSlider
        isModel={true}
        onConfirm={props.submitPayment}
        isDisabled={false}
      />
    </>
  );
};
