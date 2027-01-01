import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      paddingVertical: 24,
      paddingHorizontal: 16,
      gap: 32,
      alignItems: 'center',
    },
    amountContainer: {
      alignItems: 'center',
      gap: 4,
    },
    empolyeesCountColor: AppStylesV2.content_warning,
    textContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 4,
    },
    buttonContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 16,
    },
    halfButtonFlex: {
      flex: 0.5,
    },
    fullButtonFlex: {
      flex: 1
    }
  });

export default styles;
