const {StyleSheet} = require('react-native');

const styles = (AppStylesV2) =>
  StyleSheet.create({
    productsContainer: {
      backgroundColor: AppStylesV2.background_action,
      borderBottomRightRadius: 24,
      borderBottomLeftRadius: 24,
      paddingHorizontal: 16,
      paddingBottom: 16,
    },
    subTitleContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginVertical: 24,
    },
    itemsCountContainer: {
      flexDirection: 'row',
      height: 32,
      fontSize: 12,
      borderRadius: 8,
    },
    productCard: {marginBottom: 8},
    productCardShadow: {},
    priceContainer: {marginTop: -14, marginBottom: -6},
    hide: {
      opacity: 0,
    },
    mv24: {
      marginTop: 24,
    },
    mokafaaPointsContainer: {
      alignItems: 'center',
      paddingStart: 16,
      flexDirection: 'row',
    },
    mokafaaTxt: {
      marginRight: 4,
    },
    totalCardContainer: {
      backgroundColor: AppStylesV2.solid_color_5,
      borderRadius: 16,
      gap: 16,
      paddingBottom: 16,
    },
    locationContainer: {
      marginTop: 24,
      borderRadius: 16,
      padding: 16,
      backgroundColor: AppStylesV2.background_light,
    },
    deliveryDetailsLabel: {
      marginTop: 4,
      fontSize: 16,
      color: AppStylesV2.content_body,
      fontWeight: '500',
    },
    productCardContainer: {
      backgroundColor: AppStylesV2.background_action,
    },
    descriptionContainer: {
      justifyContent: 'center',
    },
    screenContainerContentStyle: {
      padding: 0,
      top: 0,
      paddingTop: 0,
    },
    sliderContent: {
      paddingHorizontal: 0,
    },
  });

export default styles;
