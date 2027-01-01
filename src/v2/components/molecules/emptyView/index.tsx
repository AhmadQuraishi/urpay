import React from 'react';
import { View, StyleProp, ViewStyle } from 'react-native';
import { memo } from 'react';
import Title from '../../atoms/title';
import Icon from '../../atoms/media/icon';
import SubTitle from '../../atoms/subTitle';
import Card from '../../atoms/card';
import Button, { ButtonType } from '../../atoms/button';
import { BUTTON_APPEARANCE, BUTTON_TYPES } from '../../atoms/button/constants';

type ButtonAppearance = (typeof BUTTON_APPEARANCE)[keyof typeof BUTTON_APPEARANCE];
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import { LabelTranslationType } from '../../atoms/text';

export interface IEmptyViewProps {
  iconName?: string;
  iconFill?: string;
  iconSize?: number;
  titleKey?: LabelTranslationType;
  subTitleKey?: LabelTranslationType;
  cta?: {
    iconName?: string;
    label?: LabelTranslationType;
    onPress?: () => void;
    appearance?: ButtonAppearance;
    type?: ButtonType;
  };
  style?: StyleProp<ViewStyle>;
}

const EmptyView: React.FC<IEmptyViewProps> = ({
  iconName,
  titleKey,
  subTitleKey,
  cta,
  style: customStyle,
  iconFill,
  iconSize,
}) => {
  const style = useStyle(styles);

  return (
    <Card style={[style.mainContainer, customStyle]}>
      {iconName && (
        <Icon
          name={iconName}
          fill={iconFill || style.icon.color}
          height={iconSize || 40}
          width={iconSize || 40}
          style={style.icon}
        />
      )}

      {(titleKey || subTitleKey) && (
        <View style={style.vText}>
          {titleKey && (
            <Title label={titleKey} textSize="XL" align="center" />
          )}
          {subTitleKey && (
            <SubTitle label={subTitleKey} textSize="XS" align="center" />
          )}
        </View>
      )}

      {cta && (
        <Button
          {...cta}
          appearance={cta.appearance ?? BUTTON_APPEARANCE.MEDIUM}
          type={cta.type ?? BUTTON_TYPES.PRIMARY_DEFAULT}
        />
      )}
    </Card>
  );
};

export default memo(EmptyView);
