import React from 'react';
import { ImageSourcePropType, View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Image from 'src/v2/components/atoms/media/image';
import { Util } from 'urpay/utils/index';
interface SlideProps {
  source: string;
}

const Slide: React.FC<SlideProps> = ({source}) => {
  const viewStyle = useStyle(styles);
  const {width, height} = Util.Functions.GetDeviceDimensions();
  const imageWidth = (width - 32) * (200/320);
  const imageHeight = imageWidth * (320/190);
  return (
    <Image name={source} style={viewStyle.slideImage} resizeMode="stretch" width={imageWidth} height={imageHeight}/>

  );
};

export default React.memo(Slide);


