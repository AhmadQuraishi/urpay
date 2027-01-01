import {StyleSheet} from 'react-native';

export default (AppStylesV2: Record<string, any>) =>
  StyleSheet.create({
    sectionTitle: {
      marginTop: 20,
      marginBottom: 10,
    },
    card: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 20,
      padding: 16,
      marginBottom: 4,
    },
    employeesListStack: {
      gap: 12,
    },
    toMeEmployeesScroll: {
      maxHeight: 400,
    },
    cellContent: {
      paddingVertical: 0,
      paddingHorizontal: 0,
    },
    divider: {
      height: 1,
      backgroundColor: AppStylesV2.background_gray_10,
      marginVertical: 12,
    },
    durationField: {
      marginBottom: 4,
    },
  });
