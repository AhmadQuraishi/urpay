import {HANDLE_SIZE} from './types';

const {StyleSheet} = require('react-native');

const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      marginHorizontal: 16,
      paddingTop: 12,
    },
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
    },
    amountHolderWrapper: {
      position: 'absolute',
      top: 0,
    },
    amountHolderWrapperBottom: {
      top: undefined,
      bottom: -8,
    },
    edgeStart: {
      left: 0,
    },
    edgeEnd: {
      right: 0,
    },
    amountHolder: {
      position: 'absolute',
      backgroundColor: AppStylesV2.neutrals_1000,
      borderRadius: 4,
      paddingStart: 6,
      paddingVertical: 2,
    },
    progressBar: {
      flex: 1,
      height: 4,
      backgroundColor: AppStylesV2.button_primary,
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
      marginTop: -8,
    },
    sliderHandle: {
      width: HANDLE_SIZE,
      height: HANDLE_SIZE,
      borderRadius: 100,
      backgroundColor: 'white',
      padding: 6,
      borderWidth: 10,
      borderColor: 'blue',
    },
  });

export default styles;
