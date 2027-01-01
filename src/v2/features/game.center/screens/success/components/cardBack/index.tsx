import React from 'react';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

interface ICardBackProps {
  rewardAmount: number;
}

const CardBack: React.FC<ICardBackProps> = ({rewardAmount}) => {
  const viewStyle = useStyle(styles);
  return (
    <View style={viewStyle.rewardCard}>
      <Text
        label={{key: 'WeekG.Deposit.Title4'}}
        textSize="XL"
        color={viewStyle.border_secondary}
        align="center"
        weight="bold"
      />
      <AmountLabel
        amount={rewardAmount > 0 ? rewardAmount : 0}
        currency="sar"
        amountSize="XXXL"
        currencySize="XXXL"
        textColor={viewStyle.content_inverted}
      />
      <Text
        label={{key: 'WeekG.Deposit.Description'}}
        textSize="M"
        color={viewStyle.content_inverted}
        align="center"
      />
    </View>
  );
};

export default React.memo(CardBack);
