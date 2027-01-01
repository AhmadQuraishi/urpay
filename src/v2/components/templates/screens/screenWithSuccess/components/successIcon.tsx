import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Lottie from 'src/v2/components/atoms/media/lottie';
import Image from 'src/v2/components/atoms/media/image';
import { useTheme } from 'src/Theme/useTheme';
import { Util } from 'urpay/utils';

interface SuccessIconProps {
  iconSize?: { width: number; height: number };
}

const SuccessIcon = ({ iconSize = { width: 140, height: 140 } }: SuccessIconProps) => {
  const { AppStylesV2 } = useTheme();

  if (Util.Functions.IsIOS()) {
    return <Lottie name="SuccessAnimation" style={iconSize} />;
  }

  return (
    <View style={[iconSize, styles.center]}>
      <Image
        name="ThumbsUp"
        width={iconSize.width / 2}
        height={iconSize.height / 2}
        resizeMode="contain"
        fill={AppStylesV2.content_body}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default memo(SuccessIcon);
