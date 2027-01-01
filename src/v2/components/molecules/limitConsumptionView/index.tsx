import { View } from "react-native";
import { ProgressBar } from "src/components/ProgressBar";
import Text from "src/v2/components/atoms/text";
import AmountLabel from "src/v2/components/atoms/amountLabel";
import { AppStylesV2 } from "src/AppV2.style";
import { useStyle } from "src/Theme/useStyle";
import styles from "./styles";
import useController from "./controller";
import React from "react";
export interface ILimitConsumptionViewProps {
  type: 'INCOMING' | 'OUTGOING';
}

const LimitConsumptionView :React.FC<ILimitConsumptionViewProps> = ({
    type,
}) => {
  const viewStyle = useStyle(styles);
  const {limit} = useController( type);
  return (
    <View style={viewStyle.container}>

    <View style={viewStyle.remainingLimitContainer}>
      <Text label={{key:'Limit.Hint1'}} textSize="S" />
      <AmountLabel amount={type === 'INCOMING' ? limit.totalDailyIncomingRemainingLimit : limit.totalDailyOutgoingRemainingLimit} amountSize="S" currencySize="S" decimalSize="XS" />
    </View>

    <ProgressBar
      startColor={AppStylesV2.content_action}
      endColor={AppStylesV2.content_action}
      percentage={limit.percent}
      unfilledColor={AppStylesV2.button_tertiary}
      style={viewStyle.borderRadius}
    />

    <View style={viewStyle.remainingLimitContainer}>
      <Text label={{key:'neoC&P.AmountM.Hint3'}} textSize="S" color={viewStyle.amountLabelTextColor} />
      <AmountLabel amount={type === 'INCOMING' ? limit.totalMonthlyIncomingRemainingLimit : limit.totalMonthlyOutgoingRemainingLimit} amountSize="S" currencySize="S" decimalSize="XS" textColor={viewStyle.amountLabelTextColor} />
    </View>

  </View>
  );
};

export default React.memo(LimitConsumptionView);