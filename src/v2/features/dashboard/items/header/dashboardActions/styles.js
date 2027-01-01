import {StyleSheet} from 'react-native';
import {Util} from 'urpay/utils/index';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      marginTop: 10,
      marginBottom: 30,
      justifyContent: 'space-around',
    },
    listView: {backgroundColor: 'transparent', height: 340},
    contentStyle: {padding: 0, paddingHorizontal: 0},
  });

export default styles;
