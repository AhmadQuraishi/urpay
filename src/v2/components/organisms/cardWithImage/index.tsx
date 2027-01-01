import React, {memo} from 'react';
import {StyleProp, View, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import Card from 'src/v2/components/atoms/card';
import Image from 'src/v2/components/atoms/media/image';
import Text, {
  ITextProps,
  LabelTranslationType,
} from 'src/v2/components/atoms/text';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Button, {ButtonType} from 'src/v2/components/atoms/button';
import {
  BUTTON_APPEARANCE,
  BUTTON_TYPES,
} from 'src/v2/components/atoms/button/constants';
import styles from './styles';

type ButtonAppearance =
  (typeof BUTTON_APPEARANCE)[keyof typeof BUTTON_APPEARANCE];

export type CardWithImageCTA = {
  label: LabelTranslationType;
  onPress: () => void;
  appearance?: ButtonAppearance;
  type?: ButtonType;
};

export interface CardWithImageProps {
  /** Image asset name (local) or URL (remote depending on Image config) */
  imageName: string;
  imageSourceType?: 'image' | 'icon';
  imageHeight?: number;
  overlayTitle?: LabelTranslationType;

  title?: LabelTranslationType;
  subTitle?: LabelTranslationType;
  /** Optional third line under subtitle. Defaults to primary color. */
  dateLabel?: LabelTranslationType;

  rightComponent?: React.ReactNode;
  cta?: CardWithImageCTA;

  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  cardHeight?: number;
  titleProps?: ITextProps;
  subtitleProps?: ITextProps;
  dateProps?: ITextProps;
}

const CardWithImage: React.FC<CardWithImageProps> = ({
  imageName,
  imageSourceType = 'image',
  imageHeight = 180,
  overlayTitle,
  title,
  subTitle,
  dateLabel,
  rightComponent,
  cta,
  onPress,
  style: customStyle,
  contentStyle,
  cardHeight,
  titleProps,
  subtitleProps,
  dateProps,
}) => {
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();

  return (
    <Card
      onPress={onPress}
      style={[
        viewStyle.card,
        cardHeight ? {height: cardHeight} : undefined,
        customStyle,
      ]}>
      {!!imageName && (
        <View style={[viewStyle.imageContainer, {height: imageHeight}]}>
          <Image
            name={imageName}
            sourceType={imageSourceType}
            style={viewStyle.image}
            fill="contain"
          />
        </View>
      )}

      {(title || subTitle || dateLabel || rightComponent || cta) && (
        <View style={[viewStyle.contentRow, contentStyle]}>
          <View style={viewStyle.textColumn}>
            {title && (
              <Text
                label={title}
                textSize="M"
                weight="medium"
                {...titleProps}
              />
            )}
            {subTitle && (
              <Text
                label={subTitle}
                textSize="XS"
                weight="light"
                color={AppStylesV2.content_paragraph}
                {...subtitleProps}
              />
            )}
            {dateLabel && (
              <Text
                label={dateLabel}
                color={AppStylesV2.primary}
                textSize="XS"
                weight="light"
                {...dateProps}
              />
            )}
          </View>

          {(rightComponent || cta) && (
            <View style={viewStyle.rightColumn}>
              {rightComponent}
              {cta && (
                <Button
                  appearance={cta.appearance ?? BUTTON_APPEARANCE.SMALL}
                  type={cta.type ?? BUTTON_TYPES.PRIMARY_DEFAULT}
                  label={cta.label}
                  onPress={cta.onPress}
                />
              )}
            </View>
          )}
        </View>
      )}
    </Card>
  );
};

export default memo(CardWithImage);
