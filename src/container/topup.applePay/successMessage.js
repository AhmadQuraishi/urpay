// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './successMessage.style';
import Card from '../../components/Card';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import type {TopupOptionsContextType} from '../topup.options/index.type';
import {useContext} from 'react';
import {TopupOptionsContext} from '../topup.options';
import {Util} from '../../util';

type Props = {};
export const Topup_ApplePay_Success = (props: Props) => {
  const TopupOptionsContextState: TopupOptionsContextType = useContext(
    TopupOptionsContext,
  );
  return (
    <Card style={style.mainContainer}>
      <Icon
        name={'Animation_Payment_Success'}
        style={{width: 100, height: 100}}
      />
      <Text
        size={10}
        weight={'bold'}
        color={AppStyles.base_color_10}
        style={style.text}>
        Your account has been topped up with{' '}
        {Util.Functions.MoneyFormat(TopupOptionsContextState.amt.current)} SAR
        from Apple Pay
      </Text>
      <Text
        size={6}
        weight={'regular'}
        color={AppStyles.base_color_10}
        style={style.text}>
        Now you can buy the sneakers you dreamed of!!!
      </Text>
    </Card>
  );
};
