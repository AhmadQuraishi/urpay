import {StyleSheet} from 'react-native';
 
const styles = (AppStylesV2) =>
  StyleSheet.create({
    modalContainer: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    pickerContainer: {
      backgroundColor: AppStylesV2.light,
      padding: 16,
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
    },
    buttonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 10,
    },
    buttonText: {
      fontSize: 16,
      color: AppStylesV2.primary,
      padding: 10,
    },
  });
 
export default styles;