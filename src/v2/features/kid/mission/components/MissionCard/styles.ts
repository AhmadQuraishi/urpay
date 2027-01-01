import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      padding: 16,
      borderRadius: 16,
    },
    topRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    textContent: {
      flex: 1,
      marginLeft: 12,
    },
    dateRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 6,
    },
    progressContainer: {
      marginTop: 12,
    },
    progressTrack: {
      height: 6,
      borderRadius: 3,
      backgroundColor: AppStylesV2.background_dark_10,
      overflow: 'hidden',
    },
    progressFill: {
      height: 6,
      borderRadius: 3,
      backgroundColor: AppStylesV2.content_action,
    },
    progressInfoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 6,
    },
    statusNotStartedColor: AppStylesV2.content_paragraph,
    statusOngoingColor: AppStylesV2.content_action,
    statusCompletedColor: AppStylesV2.content_positive,
    statusNegativeColor: AppStylesV2.content_negative,
    progressFillOngoing: AppStylesV2.content_action,
    progressFillCompleted: AppStylesV2.content_positive,
    progressFillNegative: AppStylesV2.content_negative,
  });

export default styles;
