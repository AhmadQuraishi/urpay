import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    contentStyle:{
      gap:16,
    },
    profileSection: {
      alignItems: 'center',
      paddingVertical: 24,
      paddingHorizontal: 16,
      gap: 8
    },
    actionButtonsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 24,
      gap: 12,
    },
    viewStyle:{
      gap:4,
      alignItems:'center'
    },
    containerStyle: {
      paddingBottom:'50%'
    }
    
  });

export default styles;