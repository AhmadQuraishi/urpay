import {BlurView} from '@react-native-community/blur';
import MaskedView from '@react-native-masked-view/masked-view';
import * as React from 'react';
import {useState} from 'react';
import {View, StyleSheet, Dimensions, Platform} from 'react-native';
import Svg, {Defs, Rect, Mask, Circle} from 'react-native-svg';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'urpay/utils/index';
type Props = {
  children: JSX.Element;
  height: number;
};
const ContentWrapper = ({children, height}: Props) => {
  const {AppStylesV2} = useTheme();
  const {width: screenWidth} = Dimensions.get('window');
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
        <MaskedView
          style={{height: viewHeight, width: viewWidth}}
          maskElement={
            <Svg height={viewHeight} width={viewWidth}>
              <Defs>
                <Mask
                  id="mask"
                  x="0"
                  y="0"
                  width={viewWidth}
                  height={viewHeight}>
                  {/* Entire blur area visible (black) */}
                  <Rect
                    x="0"
                    y="0"
                    width={viewWidth}
                    height={viewHeight}
                    fill={'white'}
                  />
                  {/* Circles we want to punch out (transparent) */}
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

              {/* Apply the mask */}
              <Rect
                x="0"
                y="0"
                width={viewWidth}
                height={viewHeight}
                fill="black"
                mask="url(#mask)"
              />
            </Svg>
          }>
          {Util.Functions.IsIOS() ? (
            <BlurView
              blurType={AppStylesV2.isDark ? 'materialDark' : 'light'}
              blurAmount={50}
              style={{
                width: viewWidth,
                height: viewHeight,
                borderRadius: 16,
              }}
            />
          ) : (
            <>
              <View
                style={{
                  backgroundColor: AppStylesV2.background_light_10,
                  width: viewWidth,
                  height: viewHeight,
                  borderRadius: 16,
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  zIndex: 1,
                }}
              />
            </>
          )}
        </MaskedView>

        <View
          onLayout={onLayout}
          style={[styles.childrenContainer, {height: height}]}>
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
  },
  container: {
    alignSelf: 'center',
  },
  blurView: {
    zIndex: -1,
    overflow: 'hidden',
  },
});

export default ContentWrapper;
