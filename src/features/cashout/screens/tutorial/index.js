// @flow
import * as React from 'react';
import {useTranslation} from 'react-i18next';

import Onboarding from 'src/container/addMoney/components/onboarding';

import useController from './useController';
import PageContainer from 'src/components/PageContainer';

function QRCashOutTutorial(): React.Node {
  const {t} = useTranslation();
  const {data, onPressNext} = useController();

  return (
    <PageContainer withPadding={false}>
      <Onboarding
        headerText={t('ATMCashWithdrawal.Header')}
        header={t('CashATMs.How.Title1')}
        tutorialData={data}
        onDone={onPressNext}
      />
    </PageContainer>
  );
}

export default QRCashOutTutorial;
