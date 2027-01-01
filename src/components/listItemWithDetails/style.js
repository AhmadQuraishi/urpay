import {StyleSheet} from 'react-native';

const style = StyleSheet.create({
  mainContainer: {
    padding: 16,
    borderBottomColor: 'transparent',
    borderBottomWidth: 0.5,
  },
  amountContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    // flexDirection: 'row',
    alignContent: 'center',
    flex: 1,
  },
  btnContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  topSectionTextContainer: {
    flex: 1,
    flexDirection: 'row',
    marginLeft: 8,
    paddingBottom: 15,
    paddingTop: 6,
    // alignItems:'center',
  },
  bottomSectionContainer: {
    justifyContent: 'center',
  },
});

export default style;
