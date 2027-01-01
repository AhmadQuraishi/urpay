import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import styles from '../carousel.style';
import View from '../../../view';
const DashboardCell = (props) => {
  const {index, items, renderItem, skeleton} = props;
  return (
    <View
      {...getTestId('View.704ccd65-3d8b-4971-bc4b-858f75e62ca8')}
      skeleton={skeleton}
      style={[styles(props).cell]}>
      <View
        {...getTestId('View.8fbcb98f-663e-412d-82c1-9f97947a9bfa')}
        style={{flex: 1}}>
        {renderItem({item: items[0], index: index * 2})}
      </View>
      <View
        {...getTestId('View.9b7eda3e-c3ba-428a-981f-92a95ceceb47')}
        style={{flex: 1, marginTop: 9}}>
        {items[1] && renderItem({item: items[1], index: index * 2 + 1})}
      </View>
    </View>
  );
};

export default React.memo(DashboardCell, (prevProps, nextProps) => {
  return prevProps.items === nextProps.items;
});
