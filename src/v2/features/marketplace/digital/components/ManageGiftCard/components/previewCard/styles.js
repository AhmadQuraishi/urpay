import {Platform, StyleSheet} from 'react-native';
import { GIFT_CARD_WIDTH } from 'src/v2/features/marketplace/digital/util';
import {getScreenHight} from 'urpay/utils/dimensionsUtil';

const style = (AppStylesV2) =>
  StyleSheet.create({
    safeArea: {
      flex: 1, // Takes the full height of the screen
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: AppStylesV2.background_default,
    },
    container: {
      backgroundColor: AppStylesV2.background_default,
      justifyContent: 'center',
      alignItems: 'center',
    },
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
    headerStyle: {paddingTop: 0},
    messageCard: {
      width: 253,
      height: 362,
      borderRadius: 20,
      padding: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    input: {
      position: 'absolute',
      top: Platform.OS === 'ios' ? '42%' : 0,
      left: 0,
      right: 0,
      bottom: 0,
      textAlign: 'center',
      textAlignVertical: 'center',
      fontSize: 18,
      color: AppStylesV2.content_inverted,
      paddingHorizontal: 20,
    },
    placeholder: {
      fontSize: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    counterContainer: {
      position: 'absolute',
      bottom: 10,
      right: 10,
    },
    counter: {
      fontSize: 14,
      color: AppStylesV2.content_inverted,
    },
    indicatorContainer: {
      marginTop: getScreenHight(4.75), // TODO: this fix an edge case for small android device
    },
    carousel: {
      width: GIFT_CARD_WIDTH,
      paddingStart: 8,
    },
  });

export default style;
