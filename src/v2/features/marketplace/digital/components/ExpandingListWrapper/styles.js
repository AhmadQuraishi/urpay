const {StyleSheet} = require('react-native');

const styles = StyleSheet.create({
  collapseExpandButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  collapseContainer: {
    transform: [{scale: 0.9}],
    zIndex: -10,
    top: 18,
    width: '100%',
    position: 'absolute',
  },
});

export default styles;
