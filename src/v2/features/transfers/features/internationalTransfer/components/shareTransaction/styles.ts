import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';
const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      width: '100%',
      paddingHorizontal: 16,
      paddingTop: 30,
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    header: {
      alignItems: 'center',
    },
    spacer: {
      height: 16,
    },
    buttonContainer: {
      flexDirection: 'row',
      gap: 16,
      justifyContent: 'center',
    },
    shareCard: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 120,
      backgroundColor: appStylesV2.button_secondary,
    },
    cardContent: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    },
    cardText: {
      marginTop: 8,
    },
  });

export default styles;
