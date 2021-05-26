// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import style from './style';
import Icon from '../Icons';

type Props = {
  onPress: () => void,
  style?: *,
  size?: number,
};
export const ButtonAddToWallet = (props: Props) => {
  return (
    <TouchableOpacity onPress={props.onPress} style={style.mainContainer}>
      <Icon
        name={'AddToAppleWalletEn'}
        width={props.size || 200}
        height={(props.size || 200) * 0.3}
        fill={'black'}
      />
    </TouchableOpacity>
  );
};
