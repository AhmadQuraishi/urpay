import { StyleSheet } from 'react-native';
import { CELL_VIEW_TYPE } from 'src/v2/components/molecules/cellView/constants';

const styles = () =>
  StyleSheet.create({
    container: {
      // width: '100%',
      // rowGap: 8,
    },
    [`container_${CELL_VIEW_TYPE.BORDERED_SECONDARY}`]: {
      rowGap: 8,
    },
    itemStyle: {
      // borderRadius: 16,
    },
  });

export default styles;
