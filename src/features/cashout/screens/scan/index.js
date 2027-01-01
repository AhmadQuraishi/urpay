// @flow
import * as React from 'react';
import {useTranslation} from 'react-i18next';

import {Loader} from 'src/components/Loader';
import QRCodeScanner from 'src/container/SacnQR/QRCodeScanner';
import Screen from 'src/features/sadad/components';

import useController from './useController';

const QRCashOutScan = (): React.Node => {
  const {t} = useTranslation();
  const {loading, onScanCode} = useController();

  return (
    <Screen withHeaderRightIcon headerText={t('ATMCashWithdrawal.Header')}>
      <QRCodeScanner
        enabled={!loading}
        title={t('CashATMs.QRS.Title')}
        description={t('CashATMs.QRS.Description')}
        onScanQR={onScanCode}
      />
      <Loader visible={loading} />
    </Screen>
  );
};

export default QRCashOutScan;
