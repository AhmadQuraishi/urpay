import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    viewShotHidden: {
      position: 'absolute',
      left: -2000,
      top: 0,
      width: 400,
      height: 500,
      backgroundColor: AppStylesV2.primary_500,
    },
    viewShotInner: {
      padding: AppStylesV2.page_padding,
      flex: 1,
    },
    cardFace: {
      width: '100%',
      // We set height manually or let contents size it.
      // Approx height of the card for the dummy capture view
      height: 208, 
      borderRadius: 24,
      overflow: 'hidden',
      backgroundColor: AppStylesV2.primary_600,
      borderWidth: 1,
      borderColor: AppStylesV2.primary_200,
      marginTop: 24,
    },
  });

export default styles;
