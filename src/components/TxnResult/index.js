// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './style';
import Icon from '../Icons';
import {AppStyles} from '../../App.style';
import Text from '../Text';
import Card from '../Card';
import {Util} from '../../util';

type Props = {
  bg?: string,
};
export const TxnResult = (props: Props): * => {
  const [size, setSize] = React.useState({width: 0, height: 0});

  const onLayout = ({nativeEvent}) => {
    setSize({
      width: nativeEvent.layout.width,
      height: nativeEvent.layout.height,
    });
  };

  return (
    <Card
      onLayout={onLayout}
      style={[style.mainContainer, {backgroundColor: props.bg}]}>
      <Icon
        name={'SuccessCheck'}
        width={70}
        height={70}
        fill={AppStyles.base_color_10}
        style={{marginBottom: 20}}
      />
      {props.children}
    </Card>
  );
};

TxnResult.defaultProps = {
  bg: AppStyles.supporting_color_4,
};
