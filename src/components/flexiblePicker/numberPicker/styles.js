import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_light,
      justifyContent: 'center',
      alignItems: 'center',
    },
    selectedDateText: {
      fontSize: 18,
      marginBottom: 20,
    },
    openButton: {
      backgroundColor: 'pink',
      paddingVertical: 12,
      paddingHorizontal: 24,
      borderRadius: 10,
    },
    openButtonText: {
      color: 'green',
      fontSize: 16,
    },
    modalBackdrop: {
      flex: 1,
      padding: 16,
      backgroundColor: AppStylesV2.background_dark_30,
      justifyContent: 'center',
    },
    modalContent: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 16,
      padding: AppStylesV2.page_padding,
      gap: AppStylesV2.page_padding,
      flexShrink: 1,
    },
    modalStyle: {
      flexGrow: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    header: {
      paddingHorizontal: 8,
      paddingVertical: 10,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },

    // DayPicker Style
    cellContainer: {
      width: '14.28%',
      height: 50,
    },
    daysGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      rowGap: 8,
    },
    dayCell: {
      width: '100%',
      height: 50,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 25,
    },
    dayText: {
      fontSize: 16,
      color: AppStylesV2.content_body,
    },

    // SELECTED CELLS
    selectedDayCell: {
      backgroundColor: AppStylesV2.content_action,
      borderRadius: 25,
    },
    selectedDayText: {
      color: AppStylesV2.content_inverted,
      fontWeight: 'bold',
    },
  });

export default styles;
