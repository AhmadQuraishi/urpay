import React from 'react';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import {styles} from './styles';
import {useController} from './useController';
import {useTheme} from 'src/Theme/useTheme';

const FxFeeChangeBanner: React.FC = () => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {shouldShow, bannerMessage, isSuccessBanner} = useController();

  if (!shouldShow || !bannerMessage) {
    return null;
  }

  return (
    <View
      style={[
        style.bannerContainer,
        {
          backgroundColor: isSuccessBanner
            ? AppStylesV2.background_light_positive
            : AppStylesV2.background_light_accent,
        },
      ]}>
      <View style={style.bannerIcon}>
        <Icon
          name={isSuccessBanner ? 'withdrawalMoney' : 'warningIcon'}
          width={20}
          height={20}
          fill={
            isSuccessBanner
              ? AppStylesV2.content_positive
              : AppStylesV2.content_accent
          }
        />
      </View>
      <Text
        color={
          isSuccessBanner
            ? AppStylesV2.content_positive
            : AppStylesV2.content_accent
        }
        label={bannerMessage}
        textSize="XS"
      />
    </View>
  );
};

export default React.memo(FxFeeChangeBanner);
