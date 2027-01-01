import React, {useMemo} from 'react';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import ScreenWithEnterAmount from 'src/v2/components/templates/screens/screenWithEnterAmount';
import {VALIDATION_MODE, LABEL_TYPE} from 'src/v2/components/templates/screens/screenWithEnterAmount/constants';
import {useController} from './useController';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import InsufficientBalanceModal from 'src/v2/components/templates/sheets/InsufficientBalanceModal';

const AmountScreen: React.FC = () => {
  const {
    handleSubmit,
    suggestedAmounts,
    showNonUrpayInfo,
    handleNonUrpayContinue,
    handleNonUrpayCancel,
    handleAddMoney,
    insufficientBalanceModalRef,
  } = useController();

  const headerProps: IScreenHeaderProps = useMemo(() => {
    return {
      headerLabel: {key: 'neopRemit.ToTran.Title1'},
      subTitleLabel: {key: 'neopRemit.ToTran.Des1'},
      closeIndicator: 'POP',
    };
  }, []);

  return (
    <>
      <ScreenWithEnterAmount
        validationMode={VALIDATION_MODE.TRANSFER}
        headerProps={headerProps}
        suggestedAmounts={suggestedAmounts}
        consumptionType="OUTGOING"
        onSubmit={handleSubmit}
        lableType={LABEL_TYPE.BALANCE}
      />


      <InfoModal
        isOpen={showNonUrpayInfo}
        onClose={handleNonUrpayCancel}
        titleLabel={{key: 'neopRemit.Recip.Title1'}}
        messageLabel={{
          key: 'neopRemit.Recip.Description1',
        }}
        icon={{name: 'information'}}
        primaryButton={{
          label: {key: 'TransferAnyway.Button'},
          action: handleNonUrpayContinue,
          disable: false,
          type: 'primary_default',
        }}
        secondaryButton={{
          label: {key: 'Discard.Button'},
          action: handleNonUrpayCancel,
          disable: false,
          type: 'secondary_default',
        }}
      />
      <InsufficientBalanceModal
        ref={insufficientBalanceModalRef}
        onPressAddMoney={handleAddMoney}
      />
    </>
  );
};

export default React.memo(AmountScreen);
