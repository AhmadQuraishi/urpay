import View from 'src/v2/components/atoms/view';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import Icon, {IIconProps} from 'src/v2/components/atoms/media/icon';
import Text, {LabelTranslationType} from 'src/v2/components/atoms/text';
import styles from './styles';
import React from 'react';

export interface IAlertBannerProps {
  label: LabelTranslationType;
  onPress?: () => void;
  iconProps?: IIconProps;
  withRightArrow?: boolean;
}
const AlertBanner: React.FC<IAlertBannerProps> = ({
  label,
  iconProps,
  withRightArrow = true,
  onPress,
}) => {
  const viewStyle = useStyle(styles);
  return (
    <TouchableOpacity
      style={viewStyle.bannerContainer}
      activeOpacity={0.8}
      onPress={onPress}>
      <View style={viewStyle.bannerContent}>
        <View style={viewStyle.alertView}>
          <Icon name="SquareWarning" width={24} fill={viewStyle.iconColor} />
          <Text
            label={label}
            color={viewStyle.contentColor}
            textSize="S"
            numberOfLines={0}
            style={viewStyle.text}
          />
        </View>
        {withRightArrow && (
          <Icon name="ArrowRight" fill={viewStyle.contentColor} width={16} />
        )}

        {iconProps && <Icon {...iconProps} />}
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(AlertBanner);
