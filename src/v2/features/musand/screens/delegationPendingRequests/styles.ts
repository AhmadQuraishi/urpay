import {StyleSheet} from 'react-native';

export const screenStyles = StyleSheet.create({
  segmentBanner: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
});

export const cardStyles = StyleSheet.create({
  card: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  rowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  leftProfile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  nameBlock: {
    flex: 1,
    gap: 2,
  },
  rightDate: {
    alignItems: 'flex-end',
    gap: 2,
    paddingStart: 8,
  },
  rowBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  avatarStack: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stackOffset: {
    marginStart: -10,
  },
});
