import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';
import {Util} from 'src/util';

const viewWidth = Util.Functions.GetDeviceDimensions().width * 0.7;

const styles = (AppStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    image: {
      width: viewWidth,
      height: viewWidth / (308 / 213),
      alignSelf: 'center',
      marginTop: AppStylesV2.page_padding,
    },
    description: {
      color: AppStylesV2.content_heading,
      opacity: 0.6,
    },
  });

export default styles;
