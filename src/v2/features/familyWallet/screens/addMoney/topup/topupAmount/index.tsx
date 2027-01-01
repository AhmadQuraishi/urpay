import React from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithEnterAmount from 'src/v2/components/templates/screens/screenWithEnterAmount';
import {VALIDATION_MODE, LABEL_TYPE} from 'src/v2/components/templates/screens/screenWithEnterAmount/constants';
import {Util} from 'urpay/utils/index';

const TopupAmount = () => {
  const {navToTopUpDetails, isLoading} = useController();
  const viewStyle = useStyle(styles);
  const amountSuggestions = Util.RemoteConfig.getGeneralConfig();
  return (
    <ScreenWithEnterAmount
      validationMode={VALIDATION_MODE.TRANSFER}
      lableType={LABEL_TYPE.BALANCE}
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: {
          key: 'neopFamilyWallet.Transfer.Header',
        },
        subTitleLabel: {
          key: 'neopFamilyWallet.Transfer.Description',
        },
      }}
      suggestedAmounts={amountSuggestions?.topupSuggestions}
      onSubmit={navToTopUpDetails}
      buttonProps={{
        loading:isLoading
      }}
    />
  );
};

export default React.memo(TopupAmount);
