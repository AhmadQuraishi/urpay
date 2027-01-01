import {StyleSheet} from 'react-native';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    flexRow: {
      flexDirection: 'row',
    },
    alignCenter: {
      alignItems: 'center',
    },
    flexFill: {
      flex: 1,
    },
    spaceBetween: {
      justifyContent: 'space-between',
    },
    dropShadow: {
      width: '100%',
      height: 64,
      marginTop: -64,
    },
    mt16: {
      marginTop: 16,
    },
    buttonView: {
      height: 38,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 16,
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      borderRadius: 100,
    },
    selectedButtonView: {
      backgroundColor: AppStylesV2.content_action,
      borderColor: AppStylesV2.content_action,
    },
    optionsContainer: {
      flexWrap: 'wrap',
      columnGap: 12,
      rowGap: 12,
    },
  });
export default styles;
