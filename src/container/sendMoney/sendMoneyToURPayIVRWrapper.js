// @flow

import getTestId from 'urpay/utils/getTestId';
import {SendMoneyToURPayIVR} from './sendMoneyToURPayIVR';
import type {SendMoneyToURPayContextType} from './sendMoneyToURPayProcess';
import React from 'react';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';

export const SendMoneyToURPayIVRWrapper = (props) => {
  const multiStepContext: SendMoneyToURPayContextType =
    React.useContext(MultiStepFlowContext);

  return (
    <SendMoneyToURPayIVR
      {...getTestId('SendMoneyToURPayIVR.2dd15e39-b9f0-416e-9e38-07a6f04cc3ee')}
      data={{
        image: multiStepContext.flowDetails.userImg,
        name: multiStepContext.flowDetails.name,
        amount: multiStepContext.flowDetails.amount,
      }}
      close={multiStepContext.close}
    />
  );
};
