import React from 'react';
import type {MarqueeTextProps} from './types';
import {Animated, ScrollView, View} from 'react-native';
import {styles} from './styles';
import Text from 'src/v2/components/atoms/text';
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
    <View style={[styles.container, {height: textHeight}]}>
      <ScrollView
        horizontal
        onContentSizeChange={(w) => {
          setTextWidth(w);
        }}
        showsHorizontalScrollIndicator={false}>
        <AnimatedText
          label={text}
          textSize={'M'}
          color={AppStylesV2.content_heading}
          // onLayout={(e) => {
          //   const {height} = e.nativeEvent.layout;
          //   setTextHeight(height);
          // }}
          style={[{transform: [{translateX: animatedValue}]}, styles.text]}
        />
      </ScrollView>
    </View>
  );
};

export default MarqueeText;
