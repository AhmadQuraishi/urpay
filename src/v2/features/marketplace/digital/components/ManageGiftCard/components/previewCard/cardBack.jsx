// @flow

import React from 'react';
import {View} from 'react-native';
import Text from 'src/components/TextV2';
import {
  getImagePathForType,
  getProductImageFullPath,
} from 'src/v2/features/marketplace/digital/util';
import style from './styles';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {Avatar} from '../../../../../../../../components/Avatar';
import {MediaGalleryEntryRole} from 'src/v2/features/marketplace/api/marketplace.types';
import {PageSpace} from 'urpay/components';
import {PageDivider} from 'src/components/PageDivider';

type Props = {
  backgroundColor: string,
  product: any,
  textMessage: string,
};

export const CardBack = ({backgroundColor, product, textMessage}: Props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const {media_gallery_entries = []} = product?.extension_attributes ?? {};
  const imagePathName = getImagePathForType(
    media_gallery_entries,
    MediaGalleryEntryRole.Small
  );
  const image_url = getProductImageFullPath(imagePathName);
  return (
    <View
      
      style={[styles.container, {paddingTop: 4}]}>
      <View
        style={[
          styles.messageCard,
          {backgroundColor: backgroundColor ?? AppStylesV2.button_secondary},
        ]}>
        <Avatar
          type="img"
          size={73}
          name={image_url}
          bgColor={AppStylesV2.background_default}
        />
        <PageSpace size={16} />
        <Text weight="600" size={24} color={AppStylesV2.neutrals_50}>
          {product?.name}
        </Text>
        <PageSpace size={18} />
        <PageDivider
          borderColor={AppStylesV2.neutrals_50}
          style={{width: '100%'}}
        />
        <PageSpace size={16} />
        <Text weight="600" size={20} color={AppStylesV2.neutrals_50}>
          "{textMessage}"
        </Text>
      </View>
    </View>
  );
};
