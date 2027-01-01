import React, {useState, useRef, useEffect} from 'react';
import {TouchableOpacity, View, StyleSheet} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import IconsV2 from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import languageUtil from 'urpay/utils/languageUtil';

export const FAQItem = ({question, answer, noDivider}) => {
  const [expanded, setExpanded] = useState(false);
  const contentHeight = useSharedValue(0);
  const animatedHeight = useSharedValue(0);
  const _styles = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const contentRef = useRef(null);

  const toggleExpand = () => {
    setExpanded((prev) => {
      const newState = !prev;
      animatedHeight.value = withTiming(newState ? contentHeight.value : 0, {
        duration: 300,
      });
      return newState;
    });
  };

  const onContentLayout = (event) => {
    const height = event.nativeEvent.layout.height;
    if (height !== 0 && contentHeight.value === 0) {
      contentHeight.value = height;
    }
  };
  const rotate = useSharedValue('0deg');
  const animatedStyle = useAnimatedStyle(() => ({
    height: animatedHeight.value,
    opacity: withTiming(expanded ? 1 : 0, {duration: 200}),
  }));

  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [{rotate: rotate.value}],
  }));

  useEffect(() => {
    rotate.value = withTiming(expanded ? '180deg' : '0deg', {duration: 200});
  }, [expanded]);

  return (
    <View style={[_styles.container, noDivider && _styles.noDivider]}>
      <TouchableOpacity onPress={toggleExpand} style={_styles.header}>
        <Text
          size="14"
          color={AppStylesV2.content_body}
          style={_styles.question}>
          {languageUtil.translate(question.text)}
        </Text>
        <Animated.View style={[_styles.icon, animatedIconStyle]}>
          <IconsV2 name={'downArrow'} fill={AppStylesV2.content_heading} />
        </Animated.View>
      </TouchableOpacity>
      {/* Invisible view for measuring height */}
      <View
        ref={contentRef}
        style={_styles.hiddenContent}
        onLayout={onContentLayout}>
        <Text
          size="14"
          color={AppStylesV2.content_paragraph}
          style={_styles.answer}>
          {languageUtil.translate(answer.text)}
        </Text>
      </View>
      {/* Animated collapsible view */}
      <Animated.View style={[_styles.answerContainer, animatedStyle]}>
        <Text
          size="14"
          color={AppStylesV2.content_paragraph}
          style={_styles.answer}>
          {languageUtil.translate(answer.text)}
        </Text>
      </Animated.View>
    </View>
  );
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      marginVertical: 8,
      borderBottomWidth: 1,
      borderColor: AppStylesV2.border_default,
      paddingBottom: 8,
      gap: 8,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    icon: {
      marginRight: 8,
    },
    expandedIcon: {
      transform: [{rotateX: '200deg'}],
    },
    question: {
      flex: 1,
    },
    answerContainer: {
      overflow: 'hidden',
    },
    hiddenContent: {
      position: 'absolute',
      opacity: 0,
      zIndex: -1,
      left: 0,
      right: 0,
    },
    answer: {},
    noDivider: {borderBottomWidth: 0, marginBottom: 0},
  });
