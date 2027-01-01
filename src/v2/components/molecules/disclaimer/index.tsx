import React, {useState, useCallback, useMemo} from 'react';
import {Pressable, View} from 'react-native';
import Icon from '../../atoms/media/icon';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Text, {LabelTranslationType} from '../../atoms/text';
import {ICON_MAP, DISCLAMIER_TYPES} from './constants';
import Button from '../../atoms/button';
import {useTheme} from 'src/Theme/useTheme';

type DisclaimerType = (typeof DISCLAMIER_TYPES)[keyof typeof DISCLAMIER_TYPES];

interface IDisclaimerProps {
  message: LabelTranslationType;
  actionLabel?: LabelTranslationType;
  onActionPress?: () => void;
  onClosePress?: () => void;
  type?: DisclaimerType;
  showCloseButton?: boolean;
}

const Disclaimer: React.FC<IDisclaimerProps> = ({
  message,
  actionLabel,
  onActionPress,
  onClosePress,
  type = DISCLAMIER_TYPES.INFO,
  showCloseButton = true,
}) => {
  const viewStyle = useStyle(styles);
  const [visible, setVisible] = useState(true);

  const {AppStylesV2} = useTheme();

  const handleClose = useCallback(() => {
    setVisible(false);
    onClosePress?.();
  }, [onClosePress]);

  const color = viewStyle[type]?.color;

  const containerStyle = useMemo(() => {
    return [viewStyle.container, viewStyle[type]];
  }, [type, viewStyle]);

  if (!visible) {
    return null;
  }

  return (
    <View style={containerStyle}>
      <View style={viewStyle.content}>
        <Icon
          name={ICON_MAP[type]}
          width={20}
          height={20}
          fill={color || AppStylesV2.light}
          style={viewStyle.icon}
        />
        <Text
          label={typeof message === 'string' ? {key: message} : message}
          textSize="S"
          style={viewStyle.message}
          color={color}
        />
      </View>
      {!!actionLabel && (
        <Pressable
          onPress={onActionPress}
          style={[{backgroundColor: color}, viewStyle.actionBtn]}>
          <Text
            label={actionLabel}
            textSize={'S'}
            color={AppStylesV2.content_inverted}
          />
        </Pressable>
      )}

      {showCloseButton && (
        <Button
          onPress={handleClose}
          iconFill={color}
          iconName="RevampClose2"
          type="icon_action"
        />
      )}
    </View>
  );
};

export default React.memo(Disclaimer);
