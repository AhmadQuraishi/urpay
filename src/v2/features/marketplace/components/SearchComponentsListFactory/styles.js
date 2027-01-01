const {StyleSheet} = require('react-native');

const styles = (AppStylesV2) => {
  return StyleSheet.create({
    listWrapperStyles: {
      borderRadius: 0,
      backgroundColor: AppStylesV2.background_default,
      paddingTop: 0,
    },
    emptyListView: {
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100%',
      paddingHorizontal: AppStylesV2.page_padding,
      marginTop: 40,
    },
    searchBarWrapper: {
      paddingHorizontal: AppStylesV2.page_padding,
      marginBottom: 26,
    },
    categoriesList: {
      marginBottom: 24,
    },
    categoryStyles: {
      color: AppStylesV2.content_heading,
    },
    emptyListViewTitleStyle: {marginBottom: 8, marginTop: 12},
    emptyListViewContainerStyle: {
      width: '80%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-start',
    },
    iconViewCircle: {
      width: 120,
      height: 120,
      borderRadius: 100,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.content_paragraph + '1A',
    },
    pageSides: {
      paddingHorizontal: 18,
    },
    mb14: {
      marginBottom: 12,
    },
    productListStyles: {
      paddingBottom: 80,
      paddingHorizontal: 0,
      marginHorizontal: 0,
      paddingTop: 34,
    },
  });
};

export default styles;
