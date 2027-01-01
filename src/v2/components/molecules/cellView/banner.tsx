import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { useStyle } from 'src/Theme/useStyle';
import Icon, { IIconProps } from 'src/v2/components/atoms/media/icon';
import Text, { LabelTranslationType } from '../../atoms/text';
import View from '../../atoms/view';
import cellViewStyles from './styles';

export interface ICellBannerProps {
  label: LabelTranslationType;
  icon?: IIconProps;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

const CellBanner: React.FC<ICellBannerProps> = ({
  label,
  icon,
  color,
  style,
}) => {
  const styles = useStyle(cellViewStyles);
  const bannerColor = color ?? styles.bannerText.color;

  return (
    <View style={[styles.banner, style]}>
      {icon && (
        <Icon
          width={12}
          height={12}
          {...icon}
          fill={icon.fill ?? bannerColor}
        />
      )}
      <Text label={label} color={bannerColor} textSize="XXS" />
    </View>
  );
};

export default React.memo(CellBanner);
