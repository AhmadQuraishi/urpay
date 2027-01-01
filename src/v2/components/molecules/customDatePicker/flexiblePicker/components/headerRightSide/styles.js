import {I18nManager, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  buttonsContainer: {
    gap: 20,
    flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
  },
});

export default styles;
