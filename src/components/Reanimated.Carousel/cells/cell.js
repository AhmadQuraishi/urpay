import * as React from 'react';
import {View} from 'react-native';
import styles from '../carousel.style';
import getTestId from 'urpay/utils/getTestId';

const Cell = (props) => {
  const {
    index,
    item,
    renderItem,
    enlargeFocused,
    selectedIndex,
    accessibilityLabel,
    testID,
  } = props;
  const getHeight = () => {
    if (props.itemHeight) {
      return {
        itemHeight:
          selectedIndex === index ? props.itemHeight : props.itemHeight - 40,
        alignSelf: 'center',
      };
    } else return undefined;
  };
  return (
    <View
      {...getTestId(
        (accessibilityLabel || testID)?.replace?.('testID-', '') + '.' + index
      )}
      style={[
        styles(props).cell,
        enlargeFocused && getHeight(),
        props.cellStyle,
      ]}>
      {renderItem({item, index})}
    </View>
  );
};

export default React.memo(Cell);
