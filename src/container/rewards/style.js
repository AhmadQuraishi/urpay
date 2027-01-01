import { Dimensions, I18nManager, StyleSheet } from 'react-native';
import { Util } from 'urpay/utils';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      backgroundColor: AppStylesV2.background_light,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0,
      height: 100,
    },
    info: {
      paddingBottom: 10,
      paddingTop: 10,
      alignItems: 'center',
    },
    name: {
      lineHeight: 16,
      alignContent: 'center',
    },
    status: {
      lineHeight: 22,
      alignContent: 'center',
      color: AppStylesV2.content_paragraph,
      marginVertical: 5,
    },
    currency: {
      lineHeight: 16,
      alignContent: 'center',
      color: AppStylesV2.content_paragraph,
    },
    distance: {
      color: AppStylesV2.content_paragraph,
      paddingLeft: 10,
    },
    amountSection: {
      flexDirection: 'row',
    },
    touchableContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
    },
    modalContainer: {
      width:
        Util.Functions.GetDeviceDimensions().width -
        AppStylesV2.page_padding * 2,
      borderRadius: AppStylesV2.border_radius,
      padding: 20,
      backgroundColor: AppStylesV2.background_light,
      alignItems: 'center',
    },
    linkContainer: {
      borderRadius: AppStylesV2.border_radius,
      //alignItems:'center',
      flex: 1,
      height: 62,
      marginRight: 10,
      padding: 5,
      paddingHorizontal: 10,
      backgroundColor: AppStylesV2.new_background_color_31,
    },
    amountContainer: {
      borderRadius: AppStylesV2.border_radius,
      alignItems: 'center',
      // justifyContent: 'space-evenly',
      padding: 24,
      backgroundColor: AppStylesV2.background_light,
      marginTop: 24,
      width: '100%',
    },
    amount: {
      flexDirection: 'row',
      alignItems: 'flex-end',
    },
    loader: { alignSelf: 'flex-start' },
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 10,
    },
    button: {
      alignItems: 'center',
      justifyContent: 'space-between',
      flexDirection: 'row',
    },
    textContainer: {
      marginTop: 10,
    },
    titleText: {
      marginBottom: 6,
    },
  });

export default style;
