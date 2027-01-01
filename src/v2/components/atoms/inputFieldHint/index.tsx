import React from 'react';
import {StyleProp, View, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import Icon from '../media/icon';
import Text, {LabelTranslationType} from '../text';
import styles from './styles';
import {FIELD_STATE_TYPES} from '../inputField/constants';

interface IInputFieldHintProps {
  type?: (typeof FIELD_STATE_TYPES)[keyof typeof FIELD_STATE_TYPES];
  label: LabelTranslationType;
  style?: StyleProp<ViewStyle>;
}

const ICON_CONFIG = {
  [FIELD_STATE_TYPES.ERROR]: 'CircleInfo',
  [FIELD_STATE_TYPES.SUCCESS]: 'TickCircle',
  [FIELD_STATE_TYPES.DEFAULT]: 'CircleInfo',
} as const;

const InputFieldHint = ({
  type = FIELD_STATE_TYPES.DEFAULT,
  label,
  style,
}: IInputFieldHintProps) => {
  const viewStyle = useStyle(styles);
  const iconName = ICON_CONFIG[type];

  const combinedStyle = React.useMemo(() => {
    return [viewStyle.hintContainer, style];
  }, [viewStyle.hintContainer, style]);

  return (
    <View style={combinedStyle}>
      <Icon name={iconName} width={14} height={14} fill={viewStyle[type]} />
      <Text label={label} style={viewStyle.hintText} color={viewStyle[type]} textSize="XXS" weight="light" />
    </View>
  );
};

export default React.memo(InputFieldHint);
