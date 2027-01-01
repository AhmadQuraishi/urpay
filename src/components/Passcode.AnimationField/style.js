import {StyleSheet, Platform} from 'react-native';

const style = StyleSheet.create({
  inputFieldMainContainer: {
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
    width: 150,
  },
  inputField: {
    opacity: 0,
    position: Platform.OS === 'android' ? 'absolute' : 'relative',
    display: Platform.OS === 'android' ? 'flex' : 'none',
  },
  passcode: {
    width: 16.4,
    height: 16.4,
    borderRadius: 16.4 / 2,
  },
});

export default style;
