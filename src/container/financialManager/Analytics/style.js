import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignSelf: 'stretch',
      paddingBottom: 32,
    },
    loadingContainer: {
      alignSelf: 'stretch',
      height: 200,
      alignItems: 'center',
      justifyContent: 'center',
    },
    headerContainer: {
      marginBottom: 24,
    },
    balanceContainer: {
      alignSelf: 'stretch',
      alignItems: 'center',
      backgroundColor: AppStylesV2.background_light,
      padding: 16,
      paddingTop: 6,
      borderRadius: 16,
    },
    tabsContainer: {
      alignSelf: 'stretch',
      marginBottom: 0,
    },
    monthPickerFieldStyle: {
      alignSelf: 'flex-start',
      justifyContent: 'flex-start',
      paddingTop: 0,
      paddingBottom: 0,
      paddingLeft: 0,
      paddingRight: 0,
      height: 22,
      backgroundColor: AppStylesV2.background_light,
      elevation: 0,
      shadowOffset: {
        height: 0,
        width: 0,
      },
      shadowRadius: 0,
    },
    monthPickerLabelStyle: {
      marginLeft: 0,
      fontSize: 14,
      marginRight: 4,
      color: AppStylesV2.content_heading,
    },
    chartContainer: {
      alignSelf: 'stretch',
      width: width - 64,
      minHeight: height / 3,
      marginBottom: 8,
      overflow: 'scroll',
    },
    barChartMinCSS: {
      minHeight: height / 3.5,
    },
    analyticsBreakUp: {
      alignSelf: 'stretch',
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    analyticBox: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    },
    modalPickerStyle: {
      paddingHorizontal: 10,
      marginTop: 10,
    },
    cardContainerStyle: {
      borderRightWidth: 1,
      borderColor: AppStylesV2.opacity_light_grey,
    },
    currencyStyle: {
      fontWeight: 'normal',
      marginBottom: 2,
    },
    amountStyle: {fontWeight: 'normal'},
  });

export default styles;
