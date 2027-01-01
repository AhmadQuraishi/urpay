import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const SCRATCH_CARD_ASPECT_RATIO = 295 / 72.056;

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: appStylesV2.background_default,
    },
    topSection: {
      flex: 1,
      justifyContent: 'space-between',
    },
    providerContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: 34,
      alignItems: 'center',
    },
    providerIcon: {
      marginStart: 4,
    },
    titleSection: {
      paddingBottom: '30%',
    },
    title: {
      marginTop: '10%',
    },
    howToButton: {
      zIndex: 100,
      alignSelf: 'center',
      marginTop: 8,
    },
    scratchCardContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'flex-end',
      paddingBottom: 50,
    },
    card: {
      width: '84%',
      borderRadius: 20,
      alignItems: 'center',
      position: 'relative',
      paddingTop: 40,
      paddingBottom: 18,
      paddingHorizontal: 14,
      backgroundColor: appStylesV2.primary,
    },
    giftBoxWrapClosed: {
      position: 'absolute',
      top: -50,
      left: 0,
      right: 0,
      zIndex: 100,
      alignItems: 'center',
    },
    giftBoxWrapOpened: {
      position: 'absolute',
      top: -60,
      left: 0,
      right: 0,
      zIndex: 100,
      alignItems: 'center',
      marginLeft: -20,
    },
    headerText: {
      alignItems: 'center',
    },
    textWrapper: {
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    },
    headerLine: {
      width: 40,
      height: 1,
      backgroundColor: appStylesV2.background_light,
    },
    headerLineSpacer: {
      marginHorizontal: 8,
    },
    divider: {
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: -14,
      marginTop: 2,
      marginBottom: 14,
    },
    dividerLine: {
      flex: 1,
      borderTopWidth: 2,
      borderStyle: 'dashed',
      opacity: 0.25,
      borderColor: appStylesV2.content_inverted,
    },
    dividerNotch: {
      width: 18,
      height: 18,
      borderRadius: 9,
      backgroundColor: appStylesV2.content_inverted,
    },
    notchLeft: {
      marginLeft: -9,
    },
    notchRight: {
      marginRight: -9,
    },
    dividerNotchLeft: {
      width: 18,
      height: 18,
      borderRadius: 9,
      backgroundColor: appStylesV2.content_inverted,
      marginLeft: -9,
    },
    dividerNotchRight: {
      width: 18,
      height: 18,
      borderRadius: 9,
      backgroundColor: appStylesV2.content_inverted,
      marginRight: -9,
    },
    scratchCard: {
      width: '100%',
      aspectRatio: SCRATCH_CARD_ASPECT_RATIO,
      borderRadius: 8,
      overflow: 'hidden',
      position: 'relative',
      backgroundColor: appStylesV2.content_inverted,
    },
    scratchText: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      justifyContent: 'center',
      alignItems: 'center',
    },
    scratchImage: {
      width: '100%',
      height: '100%',
    },
    scratchLayer: {
      width: '100%',
      height: '100%',
      backgroundColor: 'transparent',
    },
    scratchOverlayContainer: {
      position: 'absolute',
      top: -20,
      left: 0,
      height: '100%',
      width: '100%',
      flexDirection: 'row',
      flexWrap: 'wrap',
      transform: [{rotate: '9.26deg'}],
    },
    scratchOverlayRow: {
      flexDirection: 'row',
      width: '100%',
    },
    scratchOverlayHint: {
      marginRight: 10,
      marginBottom: 9,
    },
    confettiWrapper: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 20,
      elevation: 20,
    },
    confetti: {
      width: '100%',
      height: '100%',
    },
  });

export default styles;
