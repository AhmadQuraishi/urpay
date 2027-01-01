import {StyleSheet} from 'react-native';

export default (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      backgroundColor: AppStylesV2.background_default,
      height: '100%',
    },
    scrollContent: {
      paddingBottom: 96,
    },
    avatarContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 16,
    },
    textLaborName: {marginTop: 8, textTransform: 'capitalize'},
    salaryButtonContainer: {
      width: '100%',
      alignItems: 'center',
      flex: 0,
      backgroundColor: 'transparent',
      position: 'absolute',
      bottom: 30,
      paddingHorizontal: 16,
      paddingVertical: 10,
    },
    textContainer: {
      alignItems: 'flex-end',
      gap: 3.5,
      flexShrink: 0,
      marginLeft: 8,
    },
    card: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 13,
    },
    mainCard: {
      width: '100%',
      paddingHorizontal: 0,
      paddingBottom: 0,
      borderRadius: 16,
      paddingTop: 16,
    },
    mainCardContainer: {
      justifyContent: 'space-between',
      padding: 16,
    },
    mobileNumberText: {
      marginTop: 4,
    },
    paidByRow: {
      flexDirection: 'row',
      flexWrap: 'nowrap',
      alignItems: 'center',
      minWidth: 0,
    },
    paidByName: {
      flexShrink: 1,
      minWidth: 0,
    },
  });
