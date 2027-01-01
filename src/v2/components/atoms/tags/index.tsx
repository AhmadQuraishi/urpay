import React, { useMemo } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import { ICON_SIZES, SIZE, TAG_TYPE } from './constants';
import Icon from '../media/icon';
import Text, { ITextProps, LabelTranslationType } from '../text';
import { Util } from 'urpay/utils/index';
import View from '../view';

export type TagType = keyof typeof TAG_TYPE;

export interface TagsProps {
  type?: TagType;
  label?: LabelTranslationType
  size?: ITextProps['textSize'];
  style?: StyleProp<ViewStyle>;
  IconName?: string;
  skeleton?: boolean;
}

const Tags: React.FC<TagsProps> = ({
  type = TAG_TYPE.ACTIVE,
  size = 'S',
  label,
  style,
  IconName,
  skeleton,
}) => {
  const viewStyle = useStyle(styles);

  const typeStyles = useMemo(() => {
    const styleKey = type.toLowerCase();
    return viewStyle[styleKey] || {};
  }, [type, viewStyle]);

  const textColor = style?.color || typeStyles.color;
  const backgroundColor = style?.backgroundColor || typeStyles.backgroundColor;

  const containerStyle = useMemo(
    () => [viewStyle.mainContainer, viewStyle[size], { backgroundColor }, style],
    [viewStyle, size, backgroundColor, style]
  );

  const iconSize = useMemo(() => ICON_SIZES[size], [size]);

  const translationKeyType = Util.Functions.capitalizeFirstChar(type);

  return (
    <View style={containerStyle} skeleton={skeleton}>
      {IconName && (
        <Icon
          name={IconName}
          fill={textColor}
          height={iconSize}
          width={iconSize}
        />
      )}
      <Text
        label={label ?? {
          key: `${translationKeyType}.Status`
        }}
        textSize={size}
        color={textColor}
      />
    </View>
  );
};

export default React.memo(Tags);
