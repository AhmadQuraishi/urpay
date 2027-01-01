import {StyleSheet} from 'react-native';
import {DIVIDER_TYPES} from './constants';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      flex: 1,
    },
    [DIVIDER_TYPES.CELL_DIVIDER]: {
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
    },
    [DIVIDER_TYPES.SECTION_DIVIDER]: {
      borderWidth: 2,
      borderColor: AppStylesV2.border_default,
    },
    [DIVIDER_TYPES.DEFAULT_DIVIDER]: {
      borderWidth: 8,
      borderColor: AppStylesV2.border_default,
    },
    [DIVIDER_TYPES.DASHED_DIVIDER]: {
      borderWidth: 1,
      borderStyle: 'dashed',
      borderColor: AppStylesV2.border_default,
    },
    [DIVIDER_TYPES.SCREEN_DIVIDER]:{
      borderWidth: 1.5,
      borderColor: AppStylesV2.border_dark,
    }
  });

export default styles;
