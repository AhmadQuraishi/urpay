import React from 'react';

import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {useTheme} from 'src/Theme/useTheme';

import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import useController from './controller';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import SubTitle from 'src/v2/components/atoms/subTitle';
import View from 'src/v2/components/atoms/view';

const AdvanceSalarySuccess: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {amount, onDone} = useController();
  const {AppStylesV2} = useTheme();

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'SuccessMsg.Title'}}
      messageLabel={{key: 'neopC&P.ReqConfirm.Description'}}
      primaryButton={{label: {key: 'General.Done'}, onPress: onDone}}
      withDivider
      fitContent
      tight
      dividerOffsetY={256}>
      <SubTitle
        label={{key: 'Emkan.Requ.Label1'}}
        textSize="M"
        align="center"
      />
      <AmountLabel
        amount={amount}
        amountSize="XXXXL"
        currencySize="XXL"
        style={viewStyle.amountCenter}
      />
      <View style={viewStyle.rowContainer}>
        <SubTitle
          label={{key: 'Emkan.Requ.Label2'}}
          textSize="M"
          align="center"
        />
        <SubTitle
          color={AppStylesV2.content_body}
          label={{key: 'Emkan.Requ.Hint'}}
          textSize="M"
          align="center"
          style={viewStyle.hint}
        />
      </View>
    </ScreenWithSuccess>
  );
};

export default React.memo(AdvanceSalarySuccess);
