import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    profileSection: {
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 30,
    },
    nameSpace: {
      height: 25,
    },
    tagSpace: {
      height: 15,
    },
    tag: {
      padding: 6,
      alignSelf: 'center',
    },
    contentSpace: {
      height: 25,
      backgroundColor: appStylesV2.background_default,
    },
  });

export default styles;
