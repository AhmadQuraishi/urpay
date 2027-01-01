import * as React from 'react';
import styles from '../carousel.style';
import getTestId from 'urpay/utils/getTestId';
import View from '../../../view';

const Cell = (props) => {
  const {
    index,
    item,
    renderItem,
    enlargeFocused,
    selectedIndex,
    accessibilityLabel,
    testID,
    skeleton,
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
      ]}
      skeleton={skeleton}>
      {renderItem({item, index})}
    </View>
  );
};

export default React.memo(Cell);
