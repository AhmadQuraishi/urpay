import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  contactsButton: {
    marginTop: 34,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  contactsIcon: {marginRight: 4},
  icon: {
    alignSelf: 'center',
    marginBottom: 16,
  },
  image: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 16,
  },
  textContainer: {
    marginBottom: 32,
    flexGrow: 1,
  },
  title: {
    marginBottom: 12,
  },
  button: {
    marginBottom: 8,
  },
  confirmationHeaderRoot: {
    width: '100%',
    alignItems: 'center',
  },
  confirmationHeaderContent: {
    width: '100%',
    alignItems: 'center',
  },
  confirmationHeaderSkeletonBox: {
    overflow: 'hidden',
  },
  confirmationHeaderAmountRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default styles;
