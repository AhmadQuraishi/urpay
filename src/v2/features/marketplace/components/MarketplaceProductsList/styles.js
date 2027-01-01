const {StyleSheet} = require('react-native');

const styles = StyleSheet.create({
  listStyle: {
    backgroundColor: 'transparent',
    paddingTop: 8,
  },
  contentContainerStyle: {
    paddingBottom: 0,
    paddingHorizontal: 0,
  },
  rowWrapperStyle: {
    columnGap: 12,
    // paddingHorizontal: 18,
    justifyContent: 'center',
    marginBottom: 12,
  },
  transparentItem: {
    flex: 1,
  },
});

export default styles;
