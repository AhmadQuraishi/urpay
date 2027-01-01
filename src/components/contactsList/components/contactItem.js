// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {ContactsItem as ContItem} from '../contactItem';

type Props = {
  item: any,
  onPress: () => void,
  index: number,
  rightPadding?: number,
};
export const ContactItem = React.memo(
  (props: Props) => {
    return (
      <ContItem
        index={props.index}
        {...getTestId('ContItem.4f38fa12-a275-406e-ac53-4d91473d2e55')}
        item={props.item}
        onPress={props.onPress}
        key={props.index}
        style={props.containerStyle}
        rightPadding={props.rightPadding}
      />
    );
  },
  (prevProp, nextProps) => {
    return (
      prevProp.item?.mobile === nextProps.item?.mobile &&
      prevProp.item?.key === nextProps.item?.key
    );
  }
);
