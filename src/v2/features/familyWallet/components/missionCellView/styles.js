import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container:{
      paddingHorizontal:0
    },
    cellViewContent: {
      paddingHorizontal: 0,
    },
    progressBar: {
      height: 6,
      borderRadius: 6,
    },
    dateContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingTop: 8,
    },
    amountColor: AppStylesV2.content_action_light,
    startColor: AppStylesV2.content_action_light,
    endColor: AppStylesV2.content_action_light,
    unfilledColor: AppStylesV2.primary_50,
  });

export default styles;
