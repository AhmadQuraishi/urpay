import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      padding: 16,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    title: {
      flex: 1,
      marginStart: 12,
    },
    rewardLabel: {
      marginTop: 16,
    },
    rewardLabelColor: AppStylesV2.content_action_light,
    statusRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 16,
    },
    statusNotStartedColor: AppStylesV2.content_paragraph,
    statusOngoingColor: AppStylesV2.content_warning,
    statusCompletedColor: AppStylesV2.content_positive,
    progressBar: {
      height: 6,
      borderRadius: 6,
      marginTop: 8,
    },
    dateContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 8,
    },
    dateColor: AppStylesV2.content_action_light,
    progressFill: AppStylesV2.primary,
    progressUnfilled: AppStylesV2.primary_50,
    progressCompletedFill: AppStylesV2.content_positive,
    progressCompletedUnfilled: '#E6F7F1',
    progressNegativeFill: AppStylesV2.content_negative,
    progressNegativeUnfilled: AppStylesV2.background_light_negative,
    statusNegativeColor: AppStylesV2.content_negative,
  });

export default styles;
