import * as React from 'react';
import {useState} from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import Svg, {Defs, Rect, Mask, Circle} from 'react-native-svg';
import {useTheme} from 'src/Theme/useTheme';

const ContentWrapper = ({children}: any) => {
  const {AppStylesV2} = useTheme();
  const {width: screenWidth, height: height} = Dimensions.get('window');
  const viewWidth = screenWidth - 2 * AppStylesV2.page_padding;
  const circleRadius = 14;
  const circleSpacing = 11;
  const circleDiameter = circleRadius * 2;
  const totalCircleWidth = circleDiameter + circleSpacing;

  const numberOfCircles = Math.floor(
    (viewWidth - 2 * circleSpacing) / totalCircleWidth
  );

  const actualSpacing =
    (viewWidth - numberOfCircles * circleDiameter - 2 * circleSpacing) /
    (numberOfCircles - 1);
  const [viewHeight, setViewHeight] = useState(height);

  const onLayout = (event) => {
    setViewHeight(event.nativeEvent?.layout?.height || 0);
  };

  return (
    <View style={styles.container}>
      <View style={[styles.dynamicView, {width: viewWidth}]}>
        <Svg height={viewHeight} width={viewWidth}>
          <Defs>
            <Mask id="mask" x="0" y="0" width={viewWidth} height={viewHeight}>
              <Rect
                x="0"
                y="0"
                width={viewWidth}
                height={viewHeight}
                fill={AppStylesV2.content_inverted}
                rx="16"
                ry="16"
              />
              {Array.from({length: numberOfCircles}).map((_, index) => (
                <Circle
                  key={index}
                  cx={
                    circleSpacing +
                    circleRadius +
                    index * (circleDiameter + actualSpacing)
                  }
                  cy={viewHeight}
                  r={circleRadius}
                />
              ))}
            </Mask>
          </Defs>
          <Rect
            x="0"
            y="0"
            width={viewWidth}
            height={viewHeight}
            fill={AppStylesV2.background_light_10}
            mask="url(#mask)"
            rx="16"
            ry="16"
          />
        </Svg>
        <View onLayout={onLayout} style={styles.childrenContainer}>
          {children}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  dynamicView: {
    borderRadius: 16,
  },
  childrenContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    paddingBottom: 15,
  },
  container: {flexGrow: 1, marginTop: -90},
});

export default ContentWrapper;
