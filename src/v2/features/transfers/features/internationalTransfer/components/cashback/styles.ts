import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

export const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    card: {
      marginTop: 24,
      padding: 16,
    },
    content: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    textContainer: {
      flex: 1,
      marginEnd: 10,
    },
    hintText: {
      flex: 1,
    },
    descriptionText: {
      marginTop: 4,
    },
    listWrapper: {
      maxHeight: 400,
      marginTop: 16,
      paddingHorizontal: 20,
    },
    listContainer: {
      paddingBottom: 16,
    },
    detailItem: {
      marginBottom: 16,
      alignItems: 'center',
    },
    detailText: {
      lineHeight: 20,
      textAlign: 'center',
      marginBottom: 4,
    },
    providerText: {},
    bigTitle: {
      marginBottom: 16,
    },
  });
