//@flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {StatusBar, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Text from '../../../components/TextV2';
import style from './styles';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

export type TooltipProps = {
  hint: string,
  visible: boolean,
  backgroundColor?:string
};

const Tooltip = (props: TooltipProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {hint, visible} = props || {};
  const {top = 0} = useSafeAreaInsets();

  if (!visible) {
    return null;
  }

  return (
    <View
      {...getTestId('View.710aac68-d28d-4320-bd06-99458d751738')}
      style={[
        styles.toolTipContainer,
        {top: top + 25 + StatusBar.currentHeight},
      ]}>
      <View
        {...getTestId('View.5fb77439-4c3b-44fc-8a18-e3b767b0ef69')}
        style={[styles.toolTipArrow,props?.backgroundColor && { borderBottomColor: props.backgroundColor }]}
      />
      <View
        {...getTestId('View.11cee2b5-60d9-45f9-b46d-813c5c947aa6')}
        style={[styles.toolTipBox,props?.backgroundColor && { backgroundColor: props.backgroundColor }]}>
        <Text
          {...getTestId('Text.115ec576-2961-43b1-9415-4773ca69f6fb')}
          align={'center'}
          weight={'regular'}
          color={AppStylesV2.background_default}
          size="14">
          {hint}
        </Text>
      </View>
    </View>
  );
};

export default Tooltip;
