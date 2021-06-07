// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import style from './style';
import Icon from '../Icons';
import {Util} from '../../util';

type Props = {
  onPress: () => void,
  style?: *,
  size?: number,
};
export const ButtonAddToWallet = (props: Props) => {
  const [isAppleAvailable, setIsAppleAvailable] = React.useState(false);
  React.useEffect(() => {
    Util.Functions.AddToAppleWallet('', '', false, (result) => {
      if (result === false) {
        setIsAppleAvailable(false);
      } else {
        setIsAppleAvailable(true);
      }
    });
  }, []);

  if (isAppleAvailable === false) {
    return null;
  }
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
