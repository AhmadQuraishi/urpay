import React from 'react';
import {useTranslation} from 'react-i18next';

import {SuccessScreenV2} from 'src/components/SuccessScreen';

import useController from './useController';

const QRCashOutSuccess = () => {
  const {t} = useTranslation();
  const {onPressDone} = useController();

  return (
    <SuccessScreenV2
      animation={'SuccessAnimation'}
      title={t('SuccessMsg.Title')}
      description={{text: t('CashATMs.QRS.SuccessMsg1')}}
      btn={{
        label: t('General.Done'),
        action: onPressDone,
      }}
    />
  );
};
export default QRCashOutSuccess;
