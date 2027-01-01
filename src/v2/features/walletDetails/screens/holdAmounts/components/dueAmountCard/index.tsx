import React from 'react';
import {useStyle} from 'src/Theme/useStyle';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Card from 'src/v2/components/atoms/card';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import styles from './styles';
import useController from './controller';

const DueAmountCard = () => {
  const viewStyle = useStyle(styles);
  const {isLoading, outgoingDetails} = useController();

  if (isLoading === false && !outgoingDetails) {
    return null;
  }

  return (
    <Card style={viewStyle.cardStyle} skeleton={isLoading}>
      <Text
        label={{key: 'neoMusaned.Salaries.Label1'}}
        textSize="S"
        weight="medium"
      />
      <AmountLabel
        amount={outgoingDetails?.totalDueAmount}
        showDecimal
        amountSize="XXXXL"
        currencySize="XXXXL"
        decimalSize="XXL"
      />
      <View style={viewStyle.warningStyle}>
        <Text
          label={{key: 'TransList.DueAmounts.Hint1'}}
          textSize="S"
          color={viewStyle.warningStyle.color}
        />
        <AmountLabel
          amount={outgoingDetails?.totalUnsettledAmount}
          showDecimal
          amountSize="S"
          currencySize="S"
          decimalSize="XS"
          textColor={viewStyle.warningStyle.color}
        />
      </View>
    </Card>
  );
};

export default React.memo(DueAmountCard);
