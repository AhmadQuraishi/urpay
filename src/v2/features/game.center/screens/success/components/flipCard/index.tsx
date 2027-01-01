import React from 'react';
import {Animated, TouchableWithoutFeedback} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import CardBack from '../cardBack';
import CardFront from '../cardFront';

interface IFlipCardProps {
  coverUrl: string;
  rewardAmount: number;
  isFlipped: boolean;
  onFlip: () => void;
  entranceScale: Animated.AnimatedInterpolation<string | number>;
  entranceOpacity: Animated.Value;
  frontRotate: Animated.AnimatedInterpolation<string | number>;
  backRotate: Animated.AnimatedInterpolation<string | number>;
  frontOpacity: Animated.AnimatedInterpolation<string | number>;
  backOpacity: Animated.AnimatedInterpolation<string | number>;
}

const FlipCard: React.FC<IFlipCardProps> = ({
  coverUrl,
  rewardAmount,
  isFlipped,
  onFlip,
  entranceScale,
  entranceOpacity,
  frontRotate,
  backRotate,
  frontOpacity,
  backOpacity,
}) => {
  const viewStyle = useStyle(styles);
  return (
    <TouchableWithoutFeedback onPress={onFlip}>
      <Animated.View
        style={[
          viewStyle.flipContainer,
          {
            transform: [{scale: entranceScale}],
            opacity: entranceOpacity,
          },
        ]}>
        {/* Front face */}
        <Animated.View
          style={[
            viewStyle.cardFace,
            {
              transform: [{perspective: 800}, {rotateY: frontRotate}],
              opacity: frontOpacity,
            },
          ]}>
          <CardFront coverUrl={coverUrl} />
        </Animated.View>

        {/* Back face */}
        <Animated.View
          style={[
            viewStyle.cardFace,
            viewStyle.cardBack,
            {
              transform: [{perspective: 800}, {rotateY: backRotate}],
              opacity: backOpacity,
            },
          ]}>
          <CardBack rewardAmount={rewardAmount} />
        </Animated.View>
      </Animated.View>
     
    </TouchableWithoutFeedback>
  );
};

export default React.memo(FlipCard);
