// @ts-nocheck
import {StyleSheet} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

export const styles = (appStylesV2: typeof AppStylesV2) =>
  StyleSheet.create({
    card: {
      padding: appStylesV2.page_padding,
      borderRadius: appStylesV2.border_radius,
    },
    cardWrapper: {
      position: 'relative',
      marginBottom: appStylesV2.page_padding,
    },
    cashbackTagTop: {
      alignSelf: 'flex-end',
      marginTop: -appStylesV2.page_padding,
      marginEnd: -appStylesV2.page_padding,
      marginBottom: 4,
    },
    cardSelected: {
      borderColor: appStylesV2.primary,
      backgroundColor: appStylesV2.button_tertiary,
    },
    cardDefault: {
      borderColor: appStylesV2.border_default,
      backgroundColor: appStylesV2.background_light,
    },
    cardHasRequiredData: {
      backgroundColor: appStylesV2.background_default,
    },
    topRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      flex: 1,
    },
    leftBlock: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      flex: 1,
    },
    logoWrapperCenter: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    logoImage: {
      width: 40,
      height: 40,
    },
    logoImageFailed: {
      opacity: 0.5,
    },
    amountBlock: {
      marginStart: 10,
      alignItems: 'flex-start',
      justifyContent: 'center',
    },
    amountLabel: {
      gap: 8,
    },
    amountRow: {
      flexDirection: 'row',
      alignItems: 'baseline',
    },

    rightBlock: {
      alignSelf: 'stretch',
    },
    divider: {
      width: '100%',
      marginVertical: 10,
    },
    failedRow: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'center',
      minHeight: 80,
    },
    badgesRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      marginEnd: 16,
      marginBottom: 4,
    },
    moreInfoButtonContainer: {
      alignItems: 'flex-start',
    },
    moreInfoButton: {
      alignSelf: 'flex-start',
    },
    badgeIcon: {
      marginEnd: 3,
    },
    loadingContainer: {
      paddingVertical: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    errorMessage: {
      marginHorizontal: 5,
      marginStart: 15,
      flexDirection: 'row',
      flex: 1,
      alignItems: 'flex-start',
    },
    errorText: {
      flex: 1,
      marginStart: 8,
    },
    radioContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'flex-end',
    },
    hintContainer: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      marginVertical: 10,
      width: '90%',
    },
    hintIcon: {
      marginEnd: 5,
    },
    skeletonCard: {
      minHeight: 120,
      minWidth: '100%',
    },
    radioButton: {
      backgroundColor: 'transparent',
      borderWidth: 0,
      borderColor: 'transparent',
    },
    feeBlock: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    rateBlock: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    skeletonBody: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 15,
    },
    skeletonLogo: {
      width: 44,
      height: 44,
      borderRadius: 22,
      marginEnd: 10,
    },
    skeletonLines: {
      flex: 1,
      gap: 6,
    },
    skeletonLine1: {
      width: '55%',
      height: 22,
      borderRadius: 6,
    },
    skeletonLine2: {
      width: '40%',
      height: 11,
      borderRadius: 4,
    },
    skeletonLine3: {
      width: '30%',
      height: 10,
      borderRadius: 4,
    },
    skeletonRadio: {
      width: 24,
      height: 24,
      borderRadius: 12,
    },
    skeletonDivider: {
      height: 1,
      backgroundColor: appStylesV2.border_default,
      marginVertical: 12,
      opacity: 0.5,
    },
    skeletonBadgeRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    skeletonBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    skeletonBadgeIcon: {
      width: 16,
      height: 16,
      borderRadius: 4,
    },
    skeletonBadgeText: {
      width: 50,
      height: 10,
      borderRadius: 4,
    },
    skeletonButton: {
      width: 60,
      height: 10,
      borderRadius: 4,
    },
  });
