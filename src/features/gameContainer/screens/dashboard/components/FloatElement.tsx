/* eslint-disable react/react-in-jsx-scope */
import {StyleSheet, View} from 'react-native';

import getTestId from 'urpay/utils/getTestId';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Util} from 'urpay/utils/index';

import {useTheme} from 'src/Theme/useTheme';

const FloatElement = (props) => {
  const {AppStylesV2} = useTheme();

  const {style = {}} = props;

  let {bottom} = useSafeAreaInsets();
  if (!Util.Functions.IsIOS()) {
    bottom += AppStylesV2.page_padding;
  }

  return (
    // eslint-disable-next-line react/react-in-jsx-scope
    <View
      {...getTestId('View.233b5b09-3085-4e7a-bddd-5abd052cbf9b')}
      style={{
        position: 'absolute',
        flex: 1,
        left: 16,
        right: 16,
        bottom: bottom,
        height: 85 + 32,
        zIndex: 10000000,

        ...style,
      }}>
      <View
        {...getTestId('View.de284d60-34ae-41cc-97c3-db80eef58ec7')}
        style={styles.placeOrderContainer}>
        {props.children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  placeOrderContainer: {
    borderRadius: 16,
    flex: 1,
    width: '100%',
    height: '100%',
  },
  placeOrderBtn: {alignItems: 'center', justifyContent: 'center'},
});
export default FloatElement;
