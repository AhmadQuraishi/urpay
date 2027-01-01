import React from 'react';
import View from 'src/v2/components/atoms/view';
import {useStyle} from 'src/Theme/useStyle';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Button from 'src/v2/components/atoms/button';
import Card from 'src/v2/components/atoms/card';
import Text from 'src/v2/components/atoms/text';
import styles from './styles';

interface ITotalSalariesProps {
  empolyeesCount: number;
  amount: number | string;
  onSchedulePaymentPress?: () => void;
  onPayAllPress?: () => void;
  loading: boolean;
  hasOnlyNonUrPayEmployees: boolean
}

const TotalSalaries: React.FC<ITotalSalariesProps> = ({
  empolyeesCount,
  amount,
  onSchedulePaymentPress,
  onPayAllPress,
  loading,
  hasOnlyNonUrPayEmployees
}) => {
  const viewStyle = useStyle(styles);

  return (
    <Card style={viewStyle.container}>
      <View style={viewStyle.amountContainer}>
        <View style={viewStyle.textContainer}>
          <Text
            label={{key: 'neoMusaned.Salaries.Label1'}}
            textSize="S"
            skeleton={loading}
          />
          <Text
            skeleton={loading}
            label={{
              key: 'neoMusaned.Salaries.Label2',
              interpolationMap: {value: empolyeesCount},
            }}
            textSize="S"
            color={viewStyle.empolyeesCountColor}
          />
        </View>
        <AmountLabel amount={amount} currency="SAR" skeleton={loading} />
      </View>
      <View style={viewStyle.buttonContainer}>
        {!hasOnlyNonUrPayEmployees && 
          <Button
            label={{key: 'SchedulePayment.Button'}}
            type="secondary_default"
            appearance="button_medium"
            onPress={onSchedulePaymentPress}
            style={viewStyle.halfButtonFlex}
            skeleton={loading}
          />
        }
        <Button
          label={{key: 'PayAll.Button'}}
          type={hasOnlyNonUrPayEmployees ? 'primary_disabled' : 'primary_default'}
          appearance="button_medium"
          onPress={onPayAllPress}
          disabled={hasOnlyNonUrPayEmployees}
          style={hasOnlyNonUrPayEmployees ? viewStyle.fullButtonFlex : viewStyle.halfButtonFlex}
          skeleton={loading}
        />
      </View>
    </Card>
  );
};

export default React.memo(TotalSalaries);
