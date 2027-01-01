import {View} from 'react-native';
import React from 'react';
import Lottie from 'src/v2/components/atoms/media/lottie';
import { LottieAnimationName } from 'src/v2/components/atoms/media/lottie/constants';
import styles from './style';

interface SlideProps {
  data: {img: LottieAnimationName};
  textFadeAnimation?: any;
}

const OnBoardingSlide: React.FC<SlideProps> = (props) => {
  const {data} = props;
  const {img} = data;

  return (
    <View style={styles.mainContaner}>
      <View style={styles.subContainer}>
        <Lottie name={img} style={styles.lottie} />
      </View>
    </View>
  );
};

export default React.memo(OnBoardingSlide);
