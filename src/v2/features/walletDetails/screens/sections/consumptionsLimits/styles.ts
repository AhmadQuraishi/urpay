import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (AppStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    card: {
      marginHorizontal: 16,
      gap: 24,
    },
    blocks: {
      width: '100%',
      gap: 16,
    },
    block: {
      gap: 16,
    },
    statGroup: {
      gap: 4,
    },
    labelRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: AppStylesV2.secondary_yellow,
    },
    usedGroup: {
      gap: 4,
    },
    usedRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 4,
    },
    slash: {
      marginHorizontal: 2,
    },
  });

export default styles;
