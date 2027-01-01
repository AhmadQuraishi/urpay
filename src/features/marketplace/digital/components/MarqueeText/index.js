//@flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import type {MarqueeTextProps} from './types';
import {Animated, ScrollView, View} from 'react-native';
import {styles} from './styles';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import languageUtil from 'urpay/utils/languageUtil';

const AnimatedText = Animated.createAnimatedComponent(Text);

const MarqueeText = ({text, duration = 5000}: MarqueeTextProps) => {
  const {AppStylesV2} = useTheme();
  const [textWidth, setTextWidth] = React.useState(0);
  const [parentWidth, setParentWidth] = React.useState(0);
  const [textHeight, setTextHeight] = React.useState(0);
  const animatedValue = React.useRef(new Animated.Value(1000)).current;

  React.useEffect(() => {
    if (textWidth > 0 && parentWidth > 0 && textWidth > parentWidth) {
      Animated.loop(
        Animated.timing(animatedValue, {
          toValue: textWidth * (languageUtil.isRTL() ? 1 : -1),
          duration: (duration * textWidth) / 150,
          useNativeDriver: true,
        }),
        {iterations: -1, resetBeforeIteration: false}
      ).start();
    } else {
      animatedValue.setValue(0);
    }
  }, [textWidth, parentWidth]);

  const onParentLayout = (e) => {
    const {width} = e.nativeEvent.layout;
    setParentWidth(width);
  };

  return (
    <View
      {...getTestId('View.77edb36a-8bd7-4937-9b24-43f7b136fa80')}
      onLayout={onParentLayout}
      style={[styles.container, {height: textHeight}]}>
      <ScrollView
        {...getTestId('ScrollView.b7f4c2b3-157e-4273-a11e-041f0d94ff09')}
        horizontal
        onContentSizeChange={(w) => {
          setTextWidth(w);
        }}
        showsHorizontalScrollIndicator={false}>
        <AnimatedText
          {...getTestId('AnimatedText.97a261c6-f39b-4400-b540-1e434ab4892b')}
          size={16}
          color={AppStylesV2.content_heading}
          onLayout={(e) => {
            const {height} = e.nativeEvent.layout;
            setTextHeight(height);
          }}
          style={[{transform: [{translateX: animatedValue}]}, styles.text]}>
          {text}
        </AnimatedText>
      </ScrollView>
    </View>
  );
};

export default MarqueeText;
