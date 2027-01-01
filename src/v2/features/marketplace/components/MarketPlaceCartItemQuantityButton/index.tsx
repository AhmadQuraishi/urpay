
import {View} from 'react-native';
import type {MarketPlaceCartItemQuantityButtonProps} from './types';

import * as React from 'react';
import style from './styles';
import {useStyle} from 'src/Theme/useStyle';
import Quantity from 'src/v2/features/marketplace/components/quantity';

const MarketPlaceCartItemQuantityButton = ({
  product,
  onItemQuantityChanged,
  isUpdating = false,
}: MarketPlaceCartItemQuantityButtonProps) => {
  const styles = useStyle(style);
  const {qty = 1, id} = product ?? {};

  const onUpdateQuantityLocal = (newQty: number) => {
    onItemQuantityChanged?.(id, newQty);
  };

  return (
    <Quantity
      showLeftBtn
      qty={qty}
      incrementItem={onUpdateQuantityLocal.bind(null, qty + 1)}
      decrementItem={onUpdateQuantityLocal.bind(null, qty - 1)}
      circleViewStyle={styles.circleViewStyle}
      style={styles.quantityContainerStyle}
      iconSize={17}
      trashIconName="mpTrashV2"
      plusIconName="PlusII"
      minusIconName="Minus"
      isUpdating={isUpdating}
    />
  );
};

export default MarketPlaceCartItemQuantityButton;
