import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    headerView: {
      width: '100%',
      marginBottom: 16,
    },
    itemsFoundRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: appStylesV2.page_padding / 2,
    },
    clearFilterButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    sectionTitle: {
      marginBottom: 8,
    },
    skeletonGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      rowGap: 16,
    },
    skeletonItem: {
      width: '48%',
    },
    hidden: {
      display: 'none',
    },
    loader: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });

export default styles;
