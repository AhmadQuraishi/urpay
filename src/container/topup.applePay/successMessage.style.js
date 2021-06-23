import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
  mainContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    padding: 20,
    backgroundColor: AppStyles.body_bg_color_3,
    width: '90%',
  },
  text: {
    textAlign: 'center',
    marginBottom: 30,
  },
});

export default style;
