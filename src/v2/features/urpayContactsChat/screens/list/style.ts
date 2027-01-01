import { StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

export const styles = (AppStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    // revamp

    fab: {
      position: 'absolute',
      right: 18,
      bottom: 60,
      width: 52,
      height: 52,
      borderRadius: 26,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.primary,
      shadowColor: AppStylesV2.neutrals_1000,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 5,
    },

    emptyContainer: {
      backgroundColor: AppStylesV2.background_default,
    },

    metaWrap: {
      alignItems: 'flex-end',
      justifyContent: 'center',
      flexShrink: 0,
      maxWidth: 96,
    },
    unreadBubble: {
      marginTop: 6,
      minWidth: 16,
      height: 16,
      paddingHorizontal: 6,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.content_secondary,

    },
    unreadCountText: {
      fontSize: 11,
      lineHeight: 14,
    },
    bootomSheetContainer: {
      marginHorizontal: 16,
      marginBottom: 32
    }
  });
