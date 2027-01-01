import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    modalOverlay: {
      flex: 1,
      backgroundColor: AppStylesV2.background_dark_50,
      justifyContent: 'flex-end',
      margin: 0,
      padding: 0,
    },
    modalContentWrapper: {
      width: '100%',
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      backgroundColor: AppStylesV2.light,
      margin: 0,
      padding: 0,
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
    },
    modalContent: {
      flex: 1,
      padding: 16,
    },
    modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: 'bold',
    },

    itemContainer: {
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderBottomWidth: 0.25,
      borderBottomColor: AppStylesV2.border_default,
      flexDirection: 'row',
      alignItems: 'center',
    },
    optionText: {
      fontSize: 16,
    },
    selectedContainer: {},
    selectedContent: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    centeredInput: {
      textAlign: 'center',
    },
    flagStyle:{
      width:"100%",
      textAlignVertical:'center',
      justifyContent:'flex-start',
    }
  });

export default styles;
