import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, StyleProp, ViewStyle} from 'react-native';
import {useAsset} from '../IconsV2/helper';

type Props = {
  name: string,
  width?: number,
  height?: number,
  fill?: string,
  style?: StyleProp<ViewStyle>,
  source?: any,
};

function Icon(props: Props, ref): any {
  const {style, fill = 'transparent'} = props;
  const [IconView, source, customStyle] = useAsset({...props, isV1: true});

  return (
    <View
      {...getTestId('View.db816228-464d-45a6-8ff6-fd8a7f4e008c')}
    >
      <IconView

        {...getTestId('IconView.b922d74f-b2d2-4900-b704-585d9e77d5d7')}
        {...source}
        {...props}
        fill={fill}
        style={[style, customStyle]}
      />
    </View>
  );
}

export default React.forwardRef(Icon);
