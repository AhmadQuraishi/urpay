import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) => StyleSheet.create({
  container: {
    flex: 1,
  },
  plusButton: AppStylesV2.primary,
  cardsContainer: { position: 'relative', minHeight: 600 },
  actionButton: {
    paddingHorizontal: 0,
    paddingVertical: 0,
  }
});

export default styles;


