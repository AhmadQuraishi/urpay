
import * as React from 'react';
import {Image, View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {analytics} from 'src/analytics';
import {TextV2} from 'urpay/components';
import style from './styles';
import type {StoreFrontButtonProps} from './types';
import Env from 'urpay/env';
import {getImageFullPath} from 'src/v2/features/marketplace/digital/util';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const StoreFrontButton = ({
  onPress,
  text,
  imageUrl = '',
  textSize = '14',
  containerStyles,
  isSelected,
  index,
}: StoreFrontButtonProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const uriString = imageUrl !== '' ? getImageFullPath(imageUrl) : undefined;

  return (
    <TouchableOpacity
      
      style={styles.button}
      onPress={() => {
        analytics.onButtonPress(`StoreFront.${text}`);
        onPress?.();
      }}>
      <View
        
        style={[
          styles.storefrontButtonView,
          isSelected && styles.selectedButton,
          containerStyles,
        ]}>
        {imageUrl && (
          <Image
            
            source={{
              uri: uriString,
              headers: {
                'X-IBM-Client-Id': Env.XIBMClientId,
              },
            }}
            style={[styles.flagIcon, isSelected && styles.flagIconSelected]}
            resizeMode="cover"
          />
        )}
        <TextV2
          
          size={textSize}
          color={
            isSelected
              ? AppStylesV2.content_inverted
              : AppStylesV2.content_paragraph
          }>
          {text}
        </TextV2>
      </View>
    </TouchableOpacity>
  );
};

export default StoreFrontButton;
