// @flow
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import styles from './styles';
import { type DashedButtonProps } from './types';
import TextV2 from '../TextV2';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import { Avatar } from '../Avatar';
import Card from '../CardV2';
import DashedBorderCard from './DashedBorderCard';

function DashedButton(props: DashedButtonProps) {
  const style = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const {
    icon = 'CircularAdd',
    iconStyle = {},
    textColor = AppStylesV2.content_body,
    text = '',
    onPress = () => {},
    borderType = 'dashed',
    containerStyle = {},
    cardStyle = {},
    bgColorIcon = AppStylesV2.button_secondary,
    cardBackgroundColor = 'transparent',
  } = props;
  const cardContent = (
    <>
      <Avatar
        name={icon}
        type="icon"
        size={32}
        bgColor={bgColorIcon}
        style={[style.avatar, iconStyle]}
      />
      <TextV2 size={14} color={textColor} weight={510} align={'center'}>
        {text}
      </TextV2>
    </>
  );
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[borderType !== 'dashed' && style.normalBorder, containerStyle]}
      activeOpacity={0.7}>
      {borderType === 'dashed' ? (
        <>
          <DashedBorderCard />
          <Card
            backgroundColor={cardBackgroundColor}
            style={[
              style.cardContainer,
              borderType === 'dashed' && style.dashedCardContainer,
              cardStyle,
            ]}>
            {cardContent}
          </Card>
        </>
      ) : (
        <Card
          backgroundColor={cardBackgroundColor}
          style={[style.cardContainer, cardStyle]}>
          {cardContent}
        </Card>
      )}
    </TouchableOpacity>
  );
}

export default React.memo(DashedButton);
