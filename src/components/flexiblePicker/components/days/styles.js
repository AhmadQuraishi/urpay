import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    cellContainer: {
      width: '14.28%',
      aspectRatio: 1,
    },
    weekDaysRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    weekDayText: {
      width: '14.28%',
      color: AppStylesV2.content_paragraph,
    },
    daysGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      rowGap: 8,
    },
    dayCell: {
      width: '100%',
      aspectRatio: 1,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 999,
    },
    dayText: {
      fontSize: 16,
      color: AppStylesV2.content_body,
    },

    // TODAY
    todayCell: {
      borderColor: AppStylesV2.content_action_light,
      borderWidth: 1,
      backgroundColor: AppStylesV2.button_secondary,
    },
    todayText: {
      color: AppStylesV2.content_action_light,
    },

    // SELECTED CELLS
    selectedDayCell: {
      backgroundColor: AppStylesV2.content_action,
    },
    selectedDayText: {
      color: AppStylesV2.content_inverted,
      fontWeight: 'bold',
    },

    // SELECTED RANGE CELLS
    rangeDayCell: {
      backgroundColor: AppStylesV2.button_secondary,
      borderRadius: 0,
    },
    rangeDayText: {
      color: AppStylesV2.content_action_light,
    },
    startDateCell: {
      backgroundColor: AppStylesV2.content_action,
      borderRadius: 30,
    },
    endDateCell: {
      backgroundColor: AppStylesV2.content_action,
      borderRadius: 30,
    },
    startDateContainer: {
      backgroundColor: AppStylesV2.button_secondary,
      borderRadius: 0,
      zIndex: -1,
      position: 'absolute',
      width: '100%',
      borderTopLeftRadius: 30,
      borderBottomLeftRadius: 30,
    },
    endDateContainer: {
      backgroundColor: AppStylesV2.button_secondary,
      borderRadius: 0,
      position: 'absolute',
      zIndex: -1,
      width: '100%',
      borderTopRightRadius: 30,
      borderBottomRightRadius: 30,
    },

    // NOT SELECTED RANGE CELLS
    notInRange: {
      color: AppStylesV2.content_disabled,
    },
  });

export default styles;
