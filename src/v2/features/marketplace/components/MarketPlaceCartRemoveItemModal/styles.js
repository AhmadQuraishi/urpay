import {StyleSheet} from 'react-native';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    title: {
      paddingTop: 16,
      paddingBottom: 32,
      color: AppStylesV2.content_paragraph,
      fontSize: 16,
      fontStyle: 'normal',
      fontWeight: 400,
      letterSpacing: -0.8,
    },
    container: {flexDirection: 'row', justifyContent: 'center'},
    mb8: {
      marginBottom: 12,
    },
  });
export default styles;
