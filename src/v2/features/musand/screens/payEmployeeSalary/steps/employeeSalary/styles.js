import {StyleSheet} from 'react-native';
import subTitle from 'src/v2/components/atoms/subTitle';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    profileBadge: {
      marginBottom: 24,
      marginTop: 8,
      borderRadius: 16,
    },
    editIconColor: AppStylesV2.content_action,
    subTitle: {marginBottom: 8},
  });

export default styles;
