import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    consentPeriodContainer: {
      gap: 16,
      marginTop: 10,
    },
    consentPeriodPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      backgroundColor: AppStylesV2.button_tertiary,
      borderRadius: 18,
      paddingVertical: 14,
      paddingHorizontal: 16,
    },
    consentPeriodPillTextContainer: {
      gap: 2,
    },
    // No gap here (unlike consentPeriodContainer) - the connector's height
    // is bound to this row's own box, so any gap between the two rows would
    // reopen the space between the line and the next node's circle.
    timelineList: {},
    timelineItem: {
      flexDirection: 'row',
      gap: 12,
    },
    timelineIconColumn: {
      alignItems: 'center',
    },
    timelineIconCircle: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: AppStylesV2.button_tertiary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    timelineConnector: {
      flex: 1,
      width: 2,
      minHeight: 45,
      backgroundColor: AppStylesV2.button_tertiary,
    },
    timelineTextContainer: {
      flex: 1,
      gap: 2,
      paddingBottom: 12,
    },
  });

export default styles;
