import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: AppStylesV2.border_radius,
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      padding: 0,
      paddingHorizontal: 0,
      ...AppStylesV2.shadow(),
    },
    distance: {
      color: AppStylesV2.content_heading,
    },
    name: {
      alignContent: 'flex-start',
      marginTop: 3,
      marginRight: 20,
    },
    resNam: {
      alignContent: 'flex-start',
    },
    resType: {
      alignContent: 'flex-start',
      marginTop: 4,
    },
    fullWidthImg: {
      width: '100%',
      height: 105,
      borderRadius: 10,
      borderBottomRightRadius: 0,
      borderBottomLeftRadius: 0,
    },
    offerTagStyle: {
      position: 'absolute',
      top: 12,
      left: 14,
    },
    tagStyle: {
      position: 'absolute',
      top: 12,
      right: 14,
    },
    bottomContainer: {
      width: '100%',
      paddingHorizontal: 16,
      paddingVertical: 14,
    },
    bottomRow: {
      maxWidth: '75%',
      flexDirection: 'row',
    },
    status: {
      flexDirection: 'row',
      alignItems: 'center',
      //right: 4,
      padding: 6,
      paddingHorizontal: 10,
      borderRadius: 100,
    },
    detailContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    resImage: {
      height: 100,
      width: 100,
      borderRadius: 8,
    },
    secRow: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 16,
      paddingEnd: 16,
    },
    secRowHolder: {flex: 1},
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    distanceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
      marginTop: 20,
    },
    statusHolder: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 6,
      borderRadius: 16,
      backgroundColor: AppStylesV2.background_default,
      marginEnd: 4,
    },
  });

export default style;
