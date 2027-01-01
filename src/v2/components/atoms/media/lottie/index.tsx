import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { LottieAnimationName, lottieAnimations } from './constants';
import LottieView from 'lottie-react-native';
import AnimatedLottieViewProps from 'lottie-react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';

export interface LottieViewsRef {
  play: () => void;
  reset: () => void;
}

interface LottieViewsProps {
  name: LottieAnimationName;
  style?: AnimatedLottieViewProps['style'];
  withGradient?: boolean;
  onAnimationFinish?: ((isCancelled: boolean) => void) | undefined;
  colorFilters?: {keypath: string; color: string}[];
}

const Lottie = forwardRef<LottieViewsRef, LottieViewsProps>(
  ({ name, style, withGradient = false, onAnimationFinish, ...rest }, ref) => {
    const animationRef = useRef<LottieView>(null);
    const viewStyle = useStyle(styles);
    useImperativeHandle(ref, () => ({
      play: () => animationRef.current?.play?.(),
      reset: () => {
        // Reset by playing from frame 0 to 0 (effectively stopping and resetting)
        if (animationRef.current) {
          try {
            animationRef.current.play(0, 0);
          } catch (error) {
            // Fallback: just play the animation normally
            animationRef.current.play();
          }
        }
      },
    }));

    const animation = lottieAnimations[name];
    if (!animation) return null;

    const {
      source,
      autoPlay = true,
      loop = true,
      speed = 1,
      resizeMode,
      style: internalStyle,
    } = animation;

    const combinedStyle = React.useMemo(() => {
      return [internalStyle, style];
    }, [internalStyle, style]);

    const { AppStylesV2 } = useTheme();
    return (
      <>
        <LottieView
          ref={animationRef}
          source={source}
          autoPlay={autoPlay}
          loop={loop}
          speed={speed}
          resizeMode={resizeMode}
          style={combinedStyle}
          onAnimationFinish={onAnimationFinish}
          {...rest}
        />
        {withGradient && (
          <LinearGradient
            colors={['transparent', AppStylesV2.background_default]}
            style={viewStyle.gradient}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 0, y: 1 }}
          />
        )}
      </>
    );
  }
);

export default React.memo(Lottie);
