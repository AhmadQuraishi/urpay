import React from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithEnterAmount from 'src/v2/components/templates/screens/screenWithEnterAmount';
import {VALIDATION_MODE, LABEL_TYPE} from 'src/v2/components/templates/screens/screenWithEnterAmount/constants';
import {Util} from 'urpay/utils/index';

const MissionRewardAmount = () => {
  const {amountSuggestions, onSubmit} = useController();
  const viewStyle = useStyle(styles);

  return (
    <ScreenWithEnterAmount
      validationMode={VALIDATION_MODE.TRANSFER}
      lableType={LABEL_TYPE.BALANCE}
      headerProps={{
        closeIndicator: 'BOTH',
        headerLabel: {key: 'MissionRewardAmount.Title'},
      }}
      suggestedAmounts={amountSuggestions?.topupSuggestions}
      onSubmit={onSubmit}></ScreenWithEnterAmount>
  );
};
export default React.memo(MissionRewardAmount);
