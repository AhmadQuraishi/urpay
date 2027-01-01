import React from 'react';
import {View} from 'react-native';
import {memo} from 'react';
import Title from '../../atoms/title';
import Icon from '../../atoms/media/icon';
import SubTitle from '../../atoms/subTitle';
import Card from '../../atoms/card';
import Button from '../../atoms/button';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Link from '../../atoms/link';
import {LabelTranslationType} from '../../atoms/text';

export interface IErrorViewProps {
  iconName?: string;
  titleLabel?: LabelTranslationType;
  subTitleLabel?: LabelTranslationType;
  cta?: {
    iconName?: string;
    label?: LabelTranslationType;
    onPress: () => void;
  };
  link?: {
    label: LabelTranslationType;
    onPress: () => void;
  };
}

const ErrorView: React.FC<IErrorViewProps> = ({
  iconName,
  titleLabel,
  subTitleLabel,
  cta,
  link,
}) => {
  const style = useStyle(styles);

  return (
    <Card style={style.mainContainer}>
      {iconName && (
        <Icon
          name={iconName}
          fill={style.icon.color}
          height={40}
          width={40}
          style={style.icon}
        />
      )}

      {(titleLabel || subTitleLabel || link) && (
        <View style={style.vText}>
          {titleLabel && (
            <Title label={titleLabel} textSize="XL" align="center" />
          )}
          {subTitleLabel && (
            <SubTitle label={subTitleLabel} textSize="XS" align="center" />
          )}
          {link && (
            <Link
              label={link.label}
              onPress={link.onPress}
              textSize="S"
              style={style.link}
            />
          )}
        </View>
      )}

      {cta && (
        <Button {...cta} appearance="button_medium" type="primary_default" />
      )}
    </Card>
  );
};

export default memo(ErrorView);
