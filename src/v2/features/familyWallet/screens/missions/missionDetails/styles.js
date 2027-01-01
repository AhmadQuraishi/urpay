import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      gap: AppStylesV2.page_padding,
    },
    // Header Row (icon + title)
    missionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    missionTitle: {
      flex: 1,
    },
    // Date rows
    dateSection: {
      gap: 8,
    },
    dateRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    // Status progress section
    statusSection: {
      gap: 8,
    },
    statusRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    progressBar: {
      height: 6,
      borderRadius: 6,
    },
    // Reward section
    rewardSection: {
      gap: 4,
    },
    rewardAmount: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    // Participants section
    participantsSection: {
      gap: 12,
    },
    participantRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    participantInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      flex: 1,
    },
    participantNameContainer: {
      flex: 1,
    },
    // Mission Target
    missionTargetSection: {
      gap: 8,
    },
    // Footer
    footerContainer: {
      flexDirection: 'row',
      gap: 12,
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: 12,
    },
    footerButton: {
      flex: 1,
    },
    // Card wrapper
    card: {
      padding: AppStylesV2.page_padding,
      gap: 16,
    },
    // Divider
    divider: {
      height: 1,
      backgroundColor: AppStylesV2.border_default,
    },
    // Delete modal
    deleteModalContainer: {
      alignItems: 'center',
      paddingHorizontal: 24,
      paddingBottom: 24,
      gap: 16,
    },
    deleteIcon: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: '#FEE2E2',
      alignItems: 'center',
      justifyContent: 'center',
    },
    deleteTitle: {
      textAlign: 'center',
    },
    deleteMessage: {
      textAlign: 'center',
    },
    deleteButtonRow: {
      flexDirection: 'row',
      gap: 12,
      width: '100%',
    },
    deleteButton: {
      flex: 1,
    },
    // Skeleton placeholders
    skeletonRow: {
      height: 16,
      borderRadius: 4,
      width: '60%',
    },
    skeletonRowShort: {
      height: 16,
      borderRadius: 4,
      width: '40%',
    },
    skeletonRowFull: {
      height: 16,
      borderRadius: 4,
      width: '100%',
    },
    skeletonAvatar: {
      height: 40,
      width: 40,
      borderRadius: 20,
    },
    skeletonTitle: {
      height: 20,
      borderRadius: 4,
      width: '50%',
    },
    skeletonProgress: {
      height: 6,
      borderRadius: 6,
      width: '100%',
    },
    // Colors (non-style values extracted from theme)
    labelColor: AppStylesV2.content_paragraph,
    valueColor: AppStylesV2.content_heading,
    statusNotStartedColor: AppStylesV2.content_paragraph,
    statusOngoingColor: AppStylesV2.content_warning,
    statusCompletedColor: AppStylesV2.content_positive,
    statusNegativeColor: AppStylesV2.content_negative,
    progressFill: AppStylesV2.primary,
    progressUnfilled: AppStylesV2.primary_50,
    progressCompletedFill: AppStylesV2.content_positive,
    progressCompletedUnfilled: '#E6F7F1',
    progressNegativeFill: AppStylesV2.content_negative,
    progressNegativeUnfilled: AppStylesV2.background_light_negative,
    sectionTitleColor: AppStylesV2.content_paragraph,
    rewardIconColor: AppStylesV2.primary,
  });

export default styles;
