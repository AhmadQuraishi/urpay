import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    section: {
      padding: 16,
      borderRadius: 16,
    },
    missionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    missionNameContainer: {
      flex: 1,
      marginLeft: 12,
    },
    dateRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 12,
    },
    progressTrack: {
      height: 6,
      borderRadius: 3,
      backgroundColor: AppStylesV2.background_dark_10,
      overflow: 'hidden',
      marginTop: 12,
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
    sectionTitle: {
      marginBottom: 8,
    },
    hintBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      borderRadius: 12,
      gap: 8,
    },
    hintIcon: {
      alignSelf: 'flex-start',
      marginTop: 2,
    },
    hintText: {
      flex: 1,
      lineHeight: 20,
    },
    rewardRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap:4
    },
    rewardImage: {
      width: 48,
      height: 48,
      marginRight: 12,
    },
    actionCard: {
      padding: 24,
      borderRadius: 16,
      alignItems: 'center',
    },
    actionImage: {
      width: 64,
      height: 64,
      marginBottom: 16,
    },
    actionTitle: {
      textAlign: 'center',
      marginBottom: 8,
    },
    actionDesc: {
      textAlign: 'center',
      marginBottom: 20,
    },
    actionButton: {
      width: '100%',
    },
  });

export default styles;
