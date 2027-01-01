import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      backgroundColor: appStylesV2.background_light,
      paddingHorizontal: 16,
      paddingBottom: 19,
      marginTop: 16,
      paddingTop: 21.5,
      borderRadius: 16,
    },
    status: {
      textTransform: 'capitalize',
    },
    headerContainer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
    },
    bottomContainer: {
      marginTop: 13.5,
      flexDirection: 'row-reverse',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    buttonContainer: {
      flex: 0.49,
    },
    detailsContainer: {
      paddingTop: 19,
    },
    separator: {
      borderBottomColor: appStylesV2.border_default,
      borderBottomWidth: 0.8,
      marginVertical: 12,
    },
    actionsContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
    },
    actionCard: {
      width: 60,
      marginHorizontal: 5,
    },
  });

export default styles;
