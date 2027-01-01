import React, {useCallback, useMemo} from 'react';
import AvatarView, {IAvatarViewProps} from 'src/v2/components/atoms/avatar';
import {StyleProp, View, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import style from './styles';
import Title, {ITitleProps} from 'src/v2/components/atoms/title';
import SubTitle, {ISubTitleProps} from 'src/v2/components/atoms/subTitle';
import {ITextProps, LabelTranslationType} from '../../atoms/text';
import {analytics} from 'src/analytics';
import {getSafeAnalyticsLabel} from 'src/analytics/utils';

interface IVerticalCellViewProps extends Partial<IAvatarViewProps> {
  title?: LabelTranslationType;
  subtitle?: LabelTranslationType;
  numberOfLines?: number;
  amount?: string | number;
  currency?: string;
  textSize?: ITextProps['textSize'];
  containerStyle?: StyleProp<ViewStyle>;
  mainContainerStyle?: StyleProp<ViewStyle>;
  titleProps?: ITitleProps;
  subtitleProps?: ISubTitleProps;
  analyticsLabel?: LabelTranslationType;
}

const VerticalCellView: React.FC<IVerticalCellViewProps> = ({
  title,
  subtitle,
  numberOfLines,
  amount = '',
  currency,
  containerStyle,
  textSize,
  mainContainerStyle,
  titleProps,
  subtitleProps,
  onPress,
  analyticsLabel,
  ...avatarProps
}) => {
  const viewStyle = useStyle(style);

  const handlePress = useCallback(() => {
    if (!onPress) {
      return;
    }

    const label = getSafeAnalyticsLabel(analyticsLabel, title);
    if (label) {
      analytics.onButtonPress(label);
    }

    return onPress();
  }, [analyticsLabel, title, onPress]);

  const combinedMainContainerStyle = useMemo(
    () => [viewStyle.container, mainContainerStyle],
    [viewStyle.container, mainContainerStyle]
  );
  const combinedStyle = useMemo(
    () => [viewStyle.textContainer, containerStyle],
    [viewStyle.textContainer, containerStyle]
  );
  return (
    <View style={combinedMainContainerStyle}>
      <AvatarView {...avatarProps} onPress={handlePress} />
      <View style={combinedStyle}>
        {!!title && (
          <Title
            label={title}
            numberOfLines={numberOfLines}
            textSize={textSize}
            align="center"
            {...titleProps}
          />
        )}
        {!!subtitle && (
          <SubTitle
            label={subtitle}
            numberOfLines={numberOfLines}
            textSize={textSize}
            align="center"
            {...subtitleProps}
          />
        )}
        {/* {amount && (
          <AmountLabel
            amount={amount}
            amountSize="S"
            currencySize="S"
            decimalSize="S"
            currency="SAR"
          />
        )} */}
      </View>
    </View>
  );
};

export default React.memo(VerticalCellView);
