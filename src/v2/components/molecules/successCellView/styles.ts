import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
    },
    row:{
      flex:1,
      gap:4,
      alignItems:"flex-start"
    },
    colors: {
      title: AppStylesV2.content_paragraph,
      amount: AppStylesV2.content_paragraph,
    },
  });

export default styles;
