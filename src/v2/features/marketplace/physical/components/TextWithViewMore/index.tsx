import type {TextWithViewMoreProps} from './types';

import * as React from 'react';
import {useCallback, useRef, useState} from 'react';
import {
  Animated,
  NativeSyntheticEvent,
  TextLayoutEventData,
  View,
} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import style from './styles';
import {useTheme} from 'src/Theme/useTheme';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
const MAX_LIMIT = 2000;
const MIN_LIMIT = 150;

const TextWithViewMore = ({
  title,
  text,
  withChevron = true,
  titleStyles,
  descriptionStyles,
  children,
}: TextWithViewMoreProps) => {
  const [isDescriptionLong, setIsDescriptionLong] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [isDetailsFullyDisplayed, setIsDetailsFullyDisplayed] = useState(false);
  const animator = useRef(new Animated.Value(MIN_LIMIT)).current;
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();

  const animateDetailsContainer = useCallback(() => {
    if (!isDescriptionLong) {
      return;
    }
    setAnimating(true);
    const {value, offset} = animator.__getNativeConfig();
    const animateToClose = value + offset >= MAX_LIMIT;
    Animated.timing(animator, {
      toValue: animateToClose ? MIN_LIMIT : MAX_LIMIT,
      duration: 512,
      useNativeDriver: false,
    }).start(() => {
      setAnimating(false);
      setIsDetailsFullyDisplayed(!animateToClose);
    });
  }, [isDescriptionLong, animator]);

  const onDescriptionLayout = useCallback(
    (event: NativeSyntheticEvent<TextLayoutEventData>) => {
      if (
        Array.isArray(event.nativeEvent?.lines) &&
        event.nativeEvent.lines.length >= 7
      ) {
        setIsDescriptionLong(true);
      } else {
        setIsDescriptionLong(false);
      }
    },
    []
  );

  return (
    <View>
      <TouchableOpacity
        disabled={animating || !isDescriptionLong}
        activeOpacity={1}
        onPress={animateDetailsContainer}>
        <View
          style={[
            styles.flexRow,
            styles.flexFill,
            styles.spaceBetween,
            styles.alignCenter,
            // styles.mb16,
            titleStyles,
          ]}>
          <Text
            textSize="M"
            label={title}
            style={titleStyles}
            color={AppStylesV2.content_body}
          />
          {withChevron && isDescriptionLong && (
            <Animated.View
              style={{
                transform: [
                  {
                    rotateZ: animator.interpolate({
                      inputRange: [MIN_LIMIT, MAX_LIMIT],
                      outputRange: ['0deg', '180deg'],
                      extrapolate: 'clamp',
                    }),
                  },
                ],
              }}>
              <Icon
                name="mpArrowDownV2"
                fill={AppStylesV2.neutrals_500}
                width={24}
                height={24}
              />
            </Animated.View>
          )}
        </View>
      </TouchableOpacity>
      <Animated.View
        style={[
          {
            maxHeight: animator,
          },
        ]}>
        <View
          style={{
            display: !isDescriptionLong
              ? 'flex'
              : isDetailsFullyDisplayed && isDescriptionLong
                ? 'flex'
                : 'none',
          }}>
          {children}
          <TouchableOpacity
            disabled={animating || !isDescriptionLong}
            activeOpacity={1}
            onPress={animateDetailsContainer}>
            <Text
              onTextLayout={onDescriptionLayout}
              textSize="XS"
              label={text}
              style={[{paddingTop: 8}, descriptionStyles]}
              color={AppStylesV2.content_paragraph}
            />
            {/* <Text
                size="14"
                weight="light"
                color={AppStylesV2.content_paragraph}
                onTextLayout={onDescriptionLayout}
                style={descriptionStyles}>
                {text}
              </Text> */}
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
};

export default TextWithViewMore;
