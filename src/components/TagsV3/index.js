// @flow
import React from 'react';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import IconsV2 from '../IconsV2';
import {PageSpace} from '../PageSpace';
import Text from '../TextV2/TextV2';
import {useTranslation} from 'react-i18next';
import type {TagsProps} from './types';
import {Util} from 'urpay/utils/index';

function capitalizeTypeForKey(type: string): string {
  return type
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(''); // Capitalize first Char of each word
}

function Tags({
  type = '',
  withIcon = false,
  textKey,
  overridedIconName,
  overridedStyle,
}: TagsProps) {
  const style = useStyle(styles);
  const {t} = useTranslation();
  const capitalizedType = Util.Functions.capitalizeFirstChar(type);
  const translationKeyType = Util.Functions.capitalizeFirstChar(type);
  const typeStyle: {backgroundColor: string, color: string} =
    style[`${type}Style`];
  const iconName = overridedIconName ?? `Tag${capitalizedType}`;

  return (
    <View
      style={[
        style.mainContainer,
        withIcon && style.containerWithIcon,
        typeStyle,
        overridedStyle,
      ]}>
      {withIcon && (
        <>
          <IconsV2
            name={iconName}
            fill={overridedStyle ? overridedStyle?.color : typeStyle?.color}
            height={14}
            width={14}
          />
          <PageSpace isHorizontal={true} size={2} />
        </>
      )}
      <Text
        size={withIcon ? '12' : '10'}
        color={overridedStyle ? overridedStyle?.color : typeStyle?.color}>
        {textKey ?? t(`General.Tags.${translationKeyType}`, capitalizedType)}
      </Text>
    </View>
  );
}

export default React.memo(Tags);
