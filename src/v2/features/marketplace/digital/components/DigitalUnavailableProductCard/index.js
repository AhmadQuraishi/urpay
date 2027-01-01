// @flow

import * as React from 'react';
import {useMemo} from 'react';
import {View} from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import FastImage from 'react-native-fast-image';
import type {DigitalUnavailableProductCardProps} from './types';
import style from './styles';
import Text from 'src/components/TextV2/TextV2';

const defaultImage = require('src/assets/img/defaultImgOption1.png');
import {useTranslation} from 'react-i18next';
import {getProductImageFullPath} from '../../util';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const DigitalUnavailableProductCard = ({
  product,
}: DigitalUnavailableProductCardProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const {t} = useTranslation();
  const {name, image_url} = product ?? {};

  const imageUrl = useMemo(
    () => getProductImageFullPath(image_url ?? ''),
    [image_url]
  );

  return (
    <DropShadow
      
      style={styles.dropShadow}>
      <View
        
        style={styles.contentContainer}>
        <FastImage
          
          style={styles.image}
          source={
            imageUrl
              ? {
                  uri: imageUrl,
                }
              : defaultImage
          }
        />
        <View
          
          style={styles.rightContent}>
          <Text
            
            numberOfLines={1}
            color={AppStylesV2.content_heading}
            size={16}
            style={styles.title}>
            {name}
          </Text>
          <Text
            
            size={16}
            color={AppStylesV2.content_negative}>
            {t('Unavailable.Status')}
          </Text>
        </View>
      </View>
    </DropShadow>
  );
};

export default DigitalUnavailableProductCard;
