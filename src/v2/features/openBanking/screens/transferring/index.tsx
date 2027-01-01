import * as React from 'react';
import noop from 'lodash/noop';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import {useController} from './controller';

const TransferringScreen: React.FC = () => {
  const {onDone, bankName, isRedirecting, showErrorSheet, onErrorSheetDone} =
    useController();

  return (
    <>
      <ScreenWithSuccess
        titleLabel={{
          key: 'OpenBankingSuccessMsg.Title',
          interpolationMap: {value: bankName},
        }}
        messageLabel={{
          key: 'OpenBankingSuccessMsg.Description',
          interpolationMap: {value: bankName},
        }}
        primaryButton={{
          label: {key: 'general.Done'},
          onCustomPress: onDone,
        }}
        loading={isRedirecting}
        ignoreDidGoBackShit
      />
      <InfoModal
        isOpen={showErrorSheet}
        onClose={onErrorSheetDone}
        sheetSize="S"
        modalType="warning"
        icon={{name: 'RevampTriangleExclamationMark'}}
        titleLabel={{key: 'OpenBanking.Error.Title'}}
        messageLabel={{key: 'neopWallet&Vas.Service.Description'}}
        primaryButton={{
          label: {key: 'GotIt.Button'},
          type: 'primary_default',
          action: noop,
        }}
      />
    </>
  );
};

export default React.memo(TransferringScreen);
