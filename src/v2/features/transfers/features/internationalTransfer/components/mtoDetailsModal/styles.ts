import {StyleSheet} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';
import { getScreenHight } from 'urpay/utils/dimensionsUtil';
import { Util } from 'urpay/utils/index';

export const styles = (appStylesV2: typeof AppStylesV2) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: 22,
      paddingBottom: 24,
    },
    scrollContent: {
      flexGrow: 1,
  
    },
    header: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingBottom: 32,
    },
    icon: {
      height: 65,
      width: 65,
      radius: 40,
    },
    iconWU: {
      width: '100%',
    },
    mtoName: {
      flex: 1,
      marginTop: 16,
    },
    loadingContainer: {
      paddingVertical: 24,
      alignItems: 'center',
    },
    section: {
      marginBottom: 8,
      marginHorizontal:16
    }, 
    loadingView: {
          minHeight:300,
          justifyContent:"center",
          alignItems:"center"
    },
    serviceDescription: {
      marginTop: 8,
    },
    metadataHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginEnd: 18,
      marginBottom: 2,
    },
    metadataIcon: {
      marginEnd: 8,
    },
    metadataDescription: {
      marginStart: 29,
    },
    // Skeleton styles
    skeletonLine: {
      marginBottom: 8,
    },
    skeletonTextShort: {
      width: '60%',
      height: 14,
      borderRadius: 4,
    },
    skeletonTextMedium: {
      width: '80%',
      height: 14,
      borderRadius: 4,
    },
  });
