import {StyleSheet} from 'react-native';
import { Util } from 'src/util';

const { width } = Util.Functions.GetDeviceDimensions();

const itemWidth = width - 32;

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'space-between',
      alignItems: 'stretch',
    },
    listContent: {
      paddingHorizontal: 0,
      marginHorizontal: 0,
      justifyContent:'flex-end',
    },
    slideContainer: {
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
    },
    slideImage: {
      borderRadius: 16,
      overflow: 'hidden',
    },
    stepper: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: 8,
    },
    slideritemStyle: { width: itemWidth, marginBottom: 16,alignItems: 'center',justifyContent: 'flex-end' }
  });


export default styles;