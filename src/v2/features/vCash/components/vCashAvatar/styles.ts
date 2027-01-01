import { StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const styles = (theme: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      width: 36,
      height: 36,
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatar: {
      transform: [{ scale: 1.5 }],
    },
  });

export default styles;
