import {Platform, StyleSheet} from 'react-native';

import {getScreenHight} from 'src/util/dimensionsUtil';
import languageUtil from 'src/util/languageUtil';

import {WIDTH} from './constants';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_action,
    },
    confettiContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 250,
      zIndex: -1,
    },
    confetti: {
      height: '100%',
      weight: '100%',
    },
    content: {
      flex: 1,
      paddingHorizontal: AppStylesV2.page_padding,
      marginTop: getScreenHight(Platform.OS === 'ios' ? 2 : 8),
      alignItems: 'center',
      justifyContent: 'center',
    },
    instructions: {
      marginTop: 24,
      height: 45,
    },
    transactionItem: {
      backgroundColor: AppStylesV2.background_light,
      paddingHorizontal: AppStylesV2.page_padding,
      borderRadius: AppStylesV2.border_radius,
      marginTop: AppStylesV2.page_padding,
    },
    itemSubtext: {
      color: AppStylesV2.content_paragraph,
      flexShrink: 1,
    },
    boxContainer: {
      flex: 1,
      width: WIDTH,
      marginVertical: AppStylesV2.page_padding,
    },
    rewardInfo: {
      flexDirection: 'row',
      alignSelf: 'center',
    },
    rewardText: {
      fontSize: 20,
      fontWeight: 'bold',
      color: 'white',
      zIndex: 1,
    },
    rewardAmount: {
      width: 90,
      flexDirection: languageUtil.isRTL() ? 'row-reverse' : 'row',
      justifyContent: languageUtil.isRTL() ? 'flex-end' : 'flex-start',
    },
    selectText: {
      fontSize: 16,
      fontWeight: 'bold',
      color: 'white',
      zIndex: 1,
    },
    button: {
      alignSelf: 'stretch',
    },
  });

export default styles;
