import {Platform, StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
  pocketContainer: {
    height: 150,
    width: '100%',
    backgroundColor: AppStyles.body_bg_color_4,
    top: Platform.OS === 'ios' ? 40 : 0,
    marginTop: Platform.OS === 'ios' ? 0 : -80,
    zIndex: 10,
  },
  cardStatus: {
    marginVertical: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: '12.5%',
  },
  cardProduct: {
    alignItems: 'flex-end',
  },
  textColor: {
    //color: AppStyles.base_color_3,
    fontSize: 16,
    fontWeight: '600',
  },
  textColor3: {
    //color: AppStyles.base_color_3,
    fontSize: 12,
  },
  textColor2: {
    color: AppStyles.base_color_5,
    fontSize: 12,
  },
});

export default style;
