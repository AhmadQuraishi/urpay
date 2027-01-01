import languageUtil from 'urpay/utils/languageUtil';

const {StyleSheet} = require('react-native');

const styles = (AppStylesV2) => StyleSheet.create({
  contactsButton: {
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  contactsIcon: {marginRight: 4},
  icon: {
    alignSelf: 'center',
    marginTop: 16,
    marginBottom: 32,
  },
  textContainer: {
    marginBottom: 32,
    flexGrow: 1,
  },
  title: {
    marginBottom: 16,
  },
  button: {
    marginVertical: 8,
  },
  balanceInfoRow:{
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  description: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    columnGap: languageUtil.isRTL() ? 4 : 0,
  },
  descriptionAmount: {
    flexDirection: languageUtil.isRTL() ? 'row-reverse' : 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default styles;
