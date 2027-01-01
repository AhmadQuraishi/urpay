import React, {useMemo} from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import useController from './controller';
import {IKeyValViewProps} from 'src/v2/components/molecules/KeyValCellView';
import {useTopupContext} from '../../context/topupContext';
import {View} from 'react-native';
import Text from 'src/v2/components/atoms/text';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';

const TopUpSuccess: React.FC = () => {
  const {onPressDone} = useController();
  const {amount} = useTopupContext();
  const viewStyle = useStyle(styles)

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'SuccessMsg.Title'}}
      messageLabel={{key: 'neoC&P.TopUpThank.SuccessMsg1'}}
      primaryButton={{label: {key: 'General.Done'}, onPress: onPressDone}}
      screenStyle={{style: viewStyle.screenStyle}}
      withDivider
      fitContent
      tight
      dividerOffsetY={256}> 
      <View style={viewStyle.textContainer}>
        <Text
          label={{key: 'neopLocal.TeansferComp.Label3'}}
          textSize="S"
          color={viewStyle.textColor}
        />
        <AmountLabel
          amount={amount}
          currency="SAR"
          amountSize="S"
          currencySize="S"
          decimalSize="S"
          textColor={viewStyle.textColor}
        />
      </View>
    </ScreenWithSuccess>
  );
};

export default TopUpSuccess;
