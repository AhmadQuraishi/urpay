//@flow
import * as React from 'react';
import style from './styles';

import {useStyle} from 'src/Theme/useStyle';
import {memo, useMemo} from 'react';
import Card from 'src/components/CardV2';
import {List_ItemWithAmount_Item} from 'src/components/listItemWithAmount/item';

type Props = {
  amount: {amount: number, color?: string},
  title: string,
  subText?: string,
  rightText?: string,
};

const TransactionItem = ({amount, title, subText, rightText}: Props) => {
  const styles = useStyle(style);

  const item = useMemo(() => {
    return {
      topLeftText: title,
      bottomRightText: rightText,
      bottomLeftText: subText,
      topRightText: amount.amount,
      topRightColor: amount.color,
    };
  }, [amount, rightText, subText, title]);

  return (
    <Card withShadow style={styles.wrapper}>
      <List_ItemWithAmount_Item item={item} />
    </Card>
  );
};

export default memo(TransactionItem);
