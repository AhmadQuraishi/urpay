import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    rewardCard: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      height: 181,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: AppStylesV2.primary_200,
    },
    rewardsCoverImage: {
      flex: 1,
      width: '100%',
      height: "100%",
    },
  });

export default styles;
