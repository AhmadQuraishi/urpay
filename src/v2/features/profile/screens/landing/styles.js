import {StyleSheet} from 'react-native';
import {getScreenHight} from 'urpay/utils/dimensionsUtil';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      gap: 24,
      // justifyContent: 'center',
      // alignItems: 'center',
    },
    profileDataContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 16,
    },
    versionContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 3,
    },
    isDark: AppStylesV2.isDark,
    backgroundImage: {
      top: -1,
      height: getScreenHight(),
      right: -1,
      left: -1,
      position: 'absolute',
    },
    screen: {
      backgroundColor: 'transparent',
    },
    screenStyle: {
      paddingBottom: AppStylesV2.page_padding * 10,
    },
    transparent: {
      backgroundColor: 'transparent',
    },
    avatarContainer: {
      gap: 12,
    },
    phoneNumberContainer: {
      gap: 4,
      alignItems: 'center',
    },
    inviteImage: {
      marginBottom: -10,
    },
  });
export default styles;
