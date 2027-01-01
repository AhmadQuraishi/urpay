const { StyleSheet } = require('react-native');

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.skeleton_secondary,
      borderRadius: 12,
    },
    content: {
      flex: 1,
    },
    imageWrapper: {
      width: '100%',
      aspectRatio: 1.2,
      // borderRadius: 12,
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
      overflow: 'hidden',
      position: 'relative',
    },
    image: {
      width: '100%',
      height: '100%',
    },
    topButtonContainer: {
      position: 'absolute',
      width: '100%',
      paddingHorizontal: 8,
      paddingTop: 8,
      justifyContent: 'space-between',
      flexDirection: 'row',
      alignContent: 'center',
      alignItems: 'center',
    },
    topBadge: {
      width: 80,
      height: 20,
      borderRadius: 12,
    },
    heartCircle: {
      width: 28,
      height: 28,
      borderRadius: 28,
    },
    motivatingTag: {
      position: 'absolute',
      bottom: 8,
      right: 8,
      width: 60,
      height: 24,
      borderRadius: 12,
    },
    cartButtonCircle: {
      position: 'absolute',
      top: '50%',
      // top: 8,
      right: 8,
      width: 28,
      height: 28,
      borderRadius: 28,
      zIndex: 1000000,
      backgroundColor: AppStylesV2.skeleton_primary
    },
    nameWrapper: {
      padding: 12,
      marginTop: 8,
      width: '100%',
      backgroundColor: AppStylesV2.skeleton_secondary,
      borderBottomLeftRadius: 12,
      borderBottomRightRadius: 12,
      overflow: 'hidden',
    },
    brandLabel: {
      height: 10,
      width: 40,
      marginBottom: 2,
    },
    productName: {
      height: 40,
      width: '90%',
    },
    categoryLabel: {
      height: 10,
      width: 70,
      marginTop: 4,
    },
    startingFromLabel: {
      height: 8,
      width: 60,
      marginTop: 8,
    },
    priceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 4,
    },
    priceLabel: {
      height: 14,
      width: 80,
    },
    oldPriceLabel: {
      height: 12,
      width: 50,
      marginLeft: 8,
    },
    discountLabel: {
      height: 12,
      width: 30,
    },
  });

export default styles;
