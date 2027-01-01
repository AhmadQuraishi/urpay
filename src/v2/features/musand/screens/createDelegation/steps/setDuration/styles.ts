import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  monthRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  monthCell: {
    flex: 1,
  },
  noteBlock: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  noteInput: {
    minHeight: 80,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: 'normal',
  },
});
