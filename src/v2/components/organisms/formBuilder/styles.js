import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) => StyleSheet.create({
  container: {
    flex: 1,
  },
  form: {
    flex: 1,
    gap:20
  },
  titleContainer: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
  },
  scrollContent: {
    flex: 1,

  },
  scrollContentContainer: {
    flexGrow: 1,
  },
  actions: {
    flexDirection: 'row',
    // justifyContent: 'space-between',
    paddingHorizontal: 16,
    // paddingVertical: 24,
    gap: 16,
  },
  cancelButton: {
    flex: 1,
  },
  submitButton: {
    flex: 2,
  },
});

export default styles;