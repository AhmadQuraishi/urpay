import {StyleSheet} from 'react-native';

export const style = (AppStylesV2) =>
  StyleSheet.create({
    card: {
      height: 72,
      marginVertical: 12,
      marginRight: 16,
      marginLeft: 16,

      justifyContent: 'space-between',
      flexDirection: 'row',
      alignItems: 'center',
    },
    cardSkeleton: {
      borderRadius: 12,
      marginHorizontal: 16,
      paddingHorizontal: 16,
    },
    rowSkeleton: {alignItems: 'center', flexDirection: 'row'}, //try to use container
    rankSkeleton: {width: 20, height: 16, borderRadius: 4, marginRight: 10},
    avatarSkeleton: {
      width: 42,
      height: 42,
      borderRadius: 21,
      backgroundColor: '#ccc',
      marginRight: 10,
    },
    nameContainerSkeleton: {justifyContent: 'center'},
    nameSkeleton: {width: 100, height: 14, borderRadius: 4},
    scoreRowSkeleton: {flexDirection: 'row', alignItems: 'center', gap: 8},
    scoreSkeleton: {width: 40, height: 16, borderRadius: 4, marginRight: 8},
    iconSkeleton: {width: 22, height: 22, borderRadius: 11},
  });
