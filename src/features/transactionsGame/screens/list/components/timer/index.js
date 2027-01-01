//@flow
import * as React from 'react';
import {memo} from 'react';
import {View} from 'react-native';

import Icon from 'src/components/IconsV2';
import Text from 'src/components/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

import styles from './styles';
import {useController} from './useController';
import type {Props} from './types';

const CountdownTimer = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const {formatedTime} = useController(props);

  return (
    <View style={style.container}>
      <Icon
        name={'ClockV4'}
        fill={AppStylesV2.content_inverted}
        width={11}
        height={11}
      />
      <Text
        size={12}
        weight={'regular'}
        color={AppStylesV2.content_inverted}
        style={style.timeText}>
        {formatedTime}
      </Text>
    </View>
  );
};

export default memo(CountdownTimer);
