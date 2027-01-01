import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  card: {marginBottom: 12},
  header: {flexDirection: 'row', alignItems: 'flex-start', gap: 10},
  info: {flex: 1},
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  name: {flex: 1, marginRight: 8},
  amountCol: {alignItems: 'flex-end'},
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginTop: 4,
    flexWrap: 'wrap',
  },
  chevron: {alignItems: 'center', paddingVertical: 8},
  pill: {marginTop: 12},
  dueSection: {marginTop: 12},
  dueTitle: {marginBottom: 8},
  loader: {marginVertical: 12},
});

export default styles;
