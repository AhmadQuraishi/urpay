import {HANDLE_SIZE} from './types';
const {StyleSheet} = require('react-native');

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {},
    trackHolder: {
      width: '100%',
      alignItems: 'center',
      flexDirection: 'row',
      zIndex: 10000,
    },
    handleHolder: {
      width: HANDLE_SIZE,
      paddingTop: 26,
      justifyContent: 'flex-end',
      bottom: 13,
      zIndex: 100,
      alignItems: 'center',
    },
    amountHolderWrapper: {
      position: 'absolute',
      top: -8,
      alignItems: 'center',
    },
    amountHolderWrapperBottom: {
      top: 0,
    },
    amountHolderWrapperTop: {
      top: -20,
    },
    edgeStart: {
      left: -HANDLE_SIZE / 2,
      marginStart: HANDLE_SIZE / 2,

    },
    edgeEnd: {
      right: -HANDLE_SIZE / 2,
      marginEnd: HANDLE_SIZE / 2,
    },
    amountHolder: {
      position: 'absolute',
      backgroundColor: AppStylesV2.neutrals_1000,
      borderRadius: 4,
      paddingStart: 6,
      paddingVertical: 2,
      paddingHorizontal: 4,
      marginHorizontal: AppStylesV2.page_padding,
    },
    progressBar: {
      flex: 1,
      height: 4,
      backgroundColor: AppStylesV2.button_tertiary,
      borderRadius: 100,
      zIndex: 10,
    },
    progressTrack: {
      width: '100%',
      height: 4,
      backgroundColor: AppStylesV2.button_tertiary,
      position: 'absolute',
      borderRadius: 100,
      zIndex: 1,
    },
    textHolder: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
    },
    sliderHandle: {
      width: HANDLE_SIZE,
      height: HANDLE_SIZE,
      borderRadius: 100,
      backgroundColor: 'blue',
    },
    content_body: AppStylesV2.content_body,
  });

export default style;
