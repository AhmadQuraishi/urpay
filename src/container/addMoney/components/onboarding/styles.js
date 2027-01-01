import {StyleSheet} from 'react-native';

import {Util} from 'src/util';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    header: {
      marginVertical: 32,
    },
    topContainer: {
      flexGrow: 1,
      alignItems: 'center',
    },
    buttonsContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: 24,
    },
    singleView: {
      alignItems: 'center',
      width: (Util.Functions.GetDeviceDimensions().width - 100) / 3,
    },
    button: {
      padding: 10,
      width: 40,
      height: 40,
      borderRadius: 40 / 2,
      justifyContent: 'center',
      alignItems: 'center',
    },
    arrow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      height: 40,
    },
  });

export default styles;
