import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';
import {Util} from 'src/util';

const styles = (AppStylesV2: AppStylesV2Type) => {
  const viewWidth =
    Util.Functions.GetDeviceDimensions().width - 2 * AppStylesV2.page_padding;
  return StyleSheet.create({
    imageContainer: {
      width: viewWidth,
      height: viewWidth / (308 / 213),
      alignSelf: 'center',
      marginBottom: AppStylesV2.page_padding,
    },
  });
};

export default styles;
