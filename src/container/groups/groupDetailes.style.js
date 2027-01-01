// @flow
import {StyleSheet} from 'react-native';

export const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      paddingTop: 0,
      alignItems: 'center',
      backgroundColor: AppStylesV2.background_light,
    },
    circleIconViewStyle: {
      marginBottom: 0,
      paddingBottom: 0,
      marginTop: AppStylesV2.page_padding,
    },
    totalAmountStyle: {flexDirection: 'row', alignItems: 'center'},
    horizontalSeparator: {
      width: '100%',
      borderWidth: 0.5,
      borderColor: AppStylesV2.border_default,
    },
    detailedAmountContainer: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'space-around',
      width: '80%',
      paddingTop: AppStylesV2.page_padding,
    },
    verticalSeparator: {
      height: '100%',
      borderWidth: 0.5,
      borderColor: AppStylesV2.border_default,
    },
    horizontalListSeparator: {
      width: '100%',
      borderWidth: 0.5,
      borderColor: AppStylesV2.border_default,
      marginVertical: 10,
    },
  });
