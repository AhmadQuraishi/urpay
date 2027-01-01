import {Animated, View} from 'react-native';
import style from './styles';
import React, {useCallback, useEffect, useMemo, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Card from 'src/v2/components/atoms/card';
import Icon from 'src/v2/components/atoms/media/icon';
import Text from 'src/v2/components/atoms/text';
import {Text as RNText} from 'react-native';
import {TEXT_SIZES, WEIGHTS} from 'src/v2/components/atoms/text/constants';
import textStyle from 'src/v2/components/atoms/text/styles';

const AnimatedText = Animated.createAnimatedComponent(RNText);
const ANIMATION_DELAY = 1000;
const AnimatedSearchBar = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const textStyles = useStyle(textStyle);
  const {t} = useTranslation();

  const animatedIndex = useRef(new Animated.Value(0));
  const labels = useMemo(() => {
    return [
      t('DigitalPro.Search.Placeholder5', 'Gift Cards'),
      t('DigitalPro.Search.Placeholder8', 'Telecom Vouchers'),
      t('DigitalPro.Search.Placeholder7', 'Shopping Vouchers'),
      t('DigitalPro.Search.Placeholder6', 'Gaming Cards'),
      t('DigitalPro.Search.Placeholder5', 'Gift Cards'),
    ];
  }, []);

  const inputKeyFrames = useMemo(
    () => Array.from({length: labels.length}, (_, index) => index),
    [labels]
  );

  const startAnimation: (keyframe: number) => void = useCallback(
    (keyframe: number): void => {
      Animated.timing(animatedIndex.current, {
        toValue: keyframe,
        useNativeDriver: true,
        delay: ANIMATION_DELAY,
      }).start(() => {
        const shouldLoop = keyframe + 1 >= labels.length;
        const nextKeyFrame = shouldLoop ? 1 : keyframe + 1;
        if (shouldLoop) {
          animatedIndex.current.setValue(0);
        }
        startAnimation(nextKeyFrame);
      });
    },
    [labels.length]
  );

  useEffect(() => {
    animatedIndex.current.setValue(1);
    startAnimation(1);
  }, [startAnimation, labels]);

  const renderLabels = useCallback(() => {
    return labels.map((label, index) => {
      const output = inputKeyFrames.map((frame) => (frame === index ? 1 : 0));
      return (
        <AnimatedText
          key={index}
          style={[
            styles.animatedLabel,

            {
              fontSize: TEXT_SIZES.XS,
              color: AppStylesV2.content_paragraph,
              ...textStyles[WEIGHTS.BOLDER],
              opacity: animatedIndex.current?.interpolate({
                inputRange: inputKeyFrames,
                outputRange: output,
              }),
            },
          ]}>
          {label}
        </AnimatedText>
      );
    });
  }, [AppStylesV2.content_body, inputKeyFrames, labels, styles.animatedLabel]);

  return (
    <Card style={styles.searchContainer}>
      <Icon
        name={'mpSearchV2'}
        width={20}
        height={20}
        fill={AppStylesV2.neutrals_400}
        style={styles.searchIcons}
      />
      <View style={styles.textHolder}>
        <Text
          label={{key: 'neopStore.Explore.Placeholder'}}
          textSize="XS"
          color={AppStylesV2.content_paragraph}
          style={styles.fixedText}
          weight="light"
        />
        <View style={styles.animatedLabelsHolder}>{renderLabels()}</View>
      </View>
    </Card>
  );
};

export default AnimatedSearchBar;
