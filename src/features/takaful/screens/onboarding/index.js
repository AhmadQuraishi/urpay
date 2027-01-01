// @flow
import * as React from 'react';

import Onboarding from 'src/container/addMoney/components/onboarding';
import Screen from 'src/features/sadad/components/screen';
import useController from './useController';
import PageContainer from 'src/components/PageContainer';
const TakafukTutorial = (): React.Node => {
  const {
    t,
    data,
    onPressNext,
    backPressed,
    setOnBackPressed,
    activeStep,
    setActiveStep,
    onPressBack,
    AppStylesV2,
  } = useController();

  return (
    <PageContainer withPadding={false} >
      <Onboarding
        header={t('Takaful.MotorOnboard.Title1')}
        tutorialData={data}
        onDone={onPressNext}
        arrowColor={AppStylesV2.secondary_yellow}
        headerText={t('TakafulMotorInsurance.Header')}
      />
    </PageContainer>
  );
};

export default TakafukTutorial;
