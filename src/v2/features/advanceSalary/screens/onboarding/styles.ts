import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    content: {
      flex: 1,
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: 40,
    },
    container: {
      flex: 1,
      justifyContent: 'space-between',
    },
    hero: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'space-evenly',
    },
    image: {
      marginVertical: 24,
    },
    description: {
      width: '75%',
      marginTop: 16,
    },
    termsContainer: {
      alignSelf: 'flex-start',
      marginBottom: AppStylesV2.page_padding,
    },
    termsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    consentRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 12,
    },
    consentText: {
      marginStart: 8,
      marginHorizontal: 4,
      flexShrink: 1,
    },
    termsText: {
      marginStart: 8,
      marginHorizontal: 4,
    },
  });

export default styles;
