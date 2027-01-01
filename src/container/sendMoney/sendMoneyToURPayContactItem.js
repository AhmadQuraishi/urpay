// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {SendMoney_Item} from '../../components/Pages.ContactsList/item';

type Props = {
  mobile: string,
  index: number,
  name: string,
  secondRow: string,
  img: string,
  isURPay: boolean,
  setSelectedContact(index: number): void,
  selectedIndex: number | null,
  scrollToItem: (any) => void,
  IVROpen: () => void,
  tier: 'Family' | 'Full' | 'none',
  onClick: () => {},
  isDisabled?: boolean,
};

export const SendMoneyToURPayContactItem = React.memo(
  (props: Props): React.Node => {
    const [width, setWidth] = React.useState(false);

    const onLayout = (width: number) => {
      setWidth(width);
    };

    const cardToggle = () => {
      props.onClick();
    };

    return (
      <SendMoney_Item
        {...getTestId('SendMoney_Item.419306b5-2565-4761-95e3-12b85b5a4484')}
        isDisabled={props.isDisabled}
        onPress={cardToggle}
        id={props.mobile}
        onLayout={onLayout}
        index={props.index}
        name={props.name}
        secondRow={props.mobile}
        type={'mobile'}
        img={props.img}
        isUrPay={props.isURPay}
        withHorizontalPadding={false}
        withBottomMargin={false}
      />
    );
  }
);
