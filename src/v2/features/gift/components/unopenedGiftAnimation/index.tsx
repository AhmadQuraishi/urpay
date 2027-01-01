import React, {useCallback, useRef, useState, useEffect} from 'react';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Image from 'src/v2/components/atoms/media/image';
import Lottie, {LottieViewsRef} from 'src/v2/components/atoms/media/lottie';
import {useStyle} from 'src/Theme/useStyle';
import {getScaleSize} from 'urpay/utils/dimensionsUtil';
import styles from './styles';

interface UnopenedGiftAnimationProps {
  recipientName?: string;
  onAnimationComplete: () => void;
  themeImageURL: string;
}

const UnopenedGiftAnimation: React.FC<UnopenedGiftAnimationProps> = ({
  recipientName,
  onAnimationComplete,
  themeImageURL,
}) => {
  const viewStyle = useStyle(styles);

  const firstLottieRef = useRef<LottieViewsRef | null>(null);
  const secondLottieRef = useRef<LottieViewsRef | null>(null);

  const [isPlayingFirst, setIsPlayingFirst] = useState(false);
  const [isPlayingSecond, setIsPlayingSecond] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);
  const [hasFirstCompleted, setHasFirstCompleted] = useState(false);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Reset first lottie to show first frame when component mounts
  useEffect(() => {
    // Small delay to ensure lottie is mounted and shows first frame
    const timer = setTimeout(() => {
      if (firstLottieRef.current) {
        firstLottieRef.current.reset();
        // Mark as initialized after reset - this prevents early callbacks
        setIsInitialized(true);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handlePress = useCallback(() => {
    // Prevent multiple clicks while animations are playing
    if (isPlayingFirst || isPlayingSecond || hasCompleted) {
      return;
    }

    setHasUserInteracted(true);
    setIsPlayingFirst(true);
    setHasFirstCompleted(false);

    // Play first animation
    if (firstLottieRef.current) {
      firstLottieRef.current.play();
    } else {
    }
  }, [isPlayingFirst, isPlayingSecond, hasCompleted]);

  const handleFirstAnimationFinish = useCallback(
    (_isCancelled: boolean) => {
      // IGNORE if component not initialized or user hasn't interacted - prevents auto-triggering
      if (!isInitialized || !hasUserInteracted) {
        return;
      }

      if (_isCancelled) {
        setIsPlayingFirst(false);
        return;
      }

      // Only trigger second animation on first completion
      if (!hasFirstCompleted && isPlayingFirst) {
        setHasFirstCompleted(true);
        setIsPlayingFirst(false);

        // Set playing second state first, then play after a delay to ensure component is rendered
        setIsPlayingSecond(true);

        // Play second animation after state update and component render
        setTimeout(() => {
          if (secondLottieRef.current) {
            secondLottieRef.current.play();
          } else {
            // Retry after a bit more time
            setTimeout(() => {
              if (secondLottieRef.current) {
                secondLottieRef.current.play();
              } else {
              }
            }, 200);
          }
        }, 100);
      }
    },
    [hasFirstCompleted, hasUserInteracted, isPlayingFirst, isInitialized]
  );

  const handleSecondAnimationFinish = useCallback(
    (_isCancelled: boolean) => {
      // IGNORE if component not initialized or user hasn't interacted - prevents auto-triggering
      if (!isInitialized || !hasUserInteracted) {
        return;
      }

      // IGNORE if first animation hasn't completed yet
      if (!hasFirstCompleted) {
        return;
      }

      if (_isCancelled) {
        setIsPlayingSecond(false);
        return;
      }

      // Only complete if second animation was actually playing
      if (isPlayingSecond && hasFirstCompleted) {
        // Set completed state first to hide component immediately
        setHasCompleted(true);
        setIsPlayingSecond(false);

        // Call callback immediately - component will return null on next render
        onAnimationComplete();
      } else {
      }
    },
    [
      onAnimationComplete,
      hasUserInteracted,
      isPlayingSecond,
      isInitialized,
      hasFirstCompleted,
    ]
  );

  // Don't render anything if already completed - let parent handle the transition
  if (hasCompleted) {
    return null;
  }

  return (
    <View style={viewStyle.unopenedGiftContainer}>
      {/* Text below image */}
      <View style={viewStyle.unopenedGiftTextContainer}>  
        <Text
          label={{key: 'neopGifts.Gifted.Title', interpolationMap: {value: recipientName}}}
          align="center"
          style={viewStyle.unopenedGiftTitle}
        />
      </View>
      <TouchableOpacity
        activeOpacity={0.8}
        style={viewStyle.unopenedGiftTouchable}
        onPress={handlePress}
        disabled={isPlayingFirst || isPlayingSecond || hasCompleted}>
        <View style={viewStyle.unopenedGiftImageContainer}>
          {/* Gift image */}
          <Image
            name={themeImageURL}
            sourceType="image"
            width={getScaleSize(343)}
            height={getScaleSize(200)}
            style={viewStyle.unopenedGiftImage}
            resizeMode="cover"
          />

          {/* First lottie - above the image, visible until second animation starts */}
          {!isPlayingSecond && (
            <View style={viewStyle.unopenedGiftFirstLottieContainer}>
              <Lottie
                ref={firstLottieRef}
                name="RevampGiftDetail"
                style={viewStyle.unopenedGiftFirstLottie}
                onAnimationFinish={handleFirstAnimationFinish}
              />
            </View>
          )}

          {/* Second lottie - success animation, always rendered but only visible when playing */}
          {isPlayingSecond && (
            <View style={[viewStyle.unopenedGiftSecondLottieContainer]}>
              <Lottie
                ref={secondLottieRef}
                name="last_success"
                style={viewStyle.unopenedGiftSecondLottie}
                onAnimationFinish={handleSecondAnimationFinish}
              />
            </View>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default React.memo(UnopenedGiftAnimation);
