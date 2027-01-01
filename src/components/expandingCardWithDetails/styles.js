import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  touchableOpacity: {
    width: '100%',
    paddingVertical: 4,
  },
  viewContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftView: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 2,
  },
  rightView: {
    justifyContent: 'space-between',
  },
  subText: {
    marginBottom: 8,
  },
  iconContainer: {
    marginLeft: 10,
    flex: 1,
  },
  tagStyle: {
    marginTop: 8,
  },
});

export default styles;
