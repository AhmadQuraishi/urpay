// @flow
import * as React from 'react';
import {DeviceEventEmitter, View} from 'react-native';
import style from './result.style';
import Card from '../../components/Card';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import type {TopupLoyalityContextType} from './index.type';
import {TopupLoyalityContext} from './index';
import {TxnResult} from '../../components/TxnResult';

type Props = {
  setPageName: (pageName: string) => void,
};
export const _Result = (props: Props): * => {
  const topupLoyalityContextState: TopupLoyalityContextType = React.useContext<TopupLoyalityContextType>(
    TopupLoyalityContext,
  );
  React.useEffect(() => {
    const eventListener = DeviceEventEmitter.addListener(
      'eventKey',
      props.onCancel,
    );
    return () => {
      eventListener.remove();
    };
  }, []);
  return (
    <TxnResult>
      <Text
        size={8}
        weight={'bold'}
        style={{textAlign: 'center'}}
        color={AppStyles.base_color_10}>
        Your account has been topped up with{' '}
        {topupLoyalityContextState.selectedAmt} SAR from your Al Rajhi Account
      </Text>
    </TxnResult>
  );
};
