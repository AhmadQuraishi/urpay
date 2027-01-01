// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';

import {AddMoney} from './AddMoney';

import type {ButtonPressedType} from '../types';
import {EnterSchedule} from './EnterSchedule';
import {EditTime} from './EditTime';
import {EditDay} from './EditDay';

type Props = {
  buttonPressed: ButtonPressedType,
  onValidateAmount: (value: string) => Promise<void> | void,
  onEditSchedule: (
    value: string,
    type: ButtonPressedType
  ) => Promise<void> | void,
};

export const ExistenceAutoTopup = (props: Props): React.Node => {
  const {buttonPressed, onEditSchedule, onValidateAmount} = props;
  switch (buttonPressed) {
    case 'MONEY':
      return (
        <AddMoney
          {...getTestId('AddMoney.a311daaa-9b6f-442b-a31d-a4b4a81be94d')}
          onSubmit={onValidateAmount}
        />
      );
    case 'TIME':
      return (
        <EditTime
          {...getTestId('EditTime.8786841c-d256-4fba-9bfa-893cd1db9b79')}
        />
      );
    case 'FREQUENCY':
      return (
        <EnterSchedule
          {...getTestId('EnterSchedule.dc6dc2c2-9d47-4f16-b02b-4d669ab523a5')}
          buttonType={buttonPressed}
          onSubmit={onEditSchedule}
        />
      );
    case 'RECURRING_DAY':
      return (
        <EditDay
          {...getTestId('EditDay.fd1554ef-e71d-4ce2-af84-bab540e73b11')}
        />
      );
    case 'RECURRING_DATE':
      return (
        <EditDay
          {...getTestId('EditDay.969d3efa-6532-4848-995f-a6eb0085c6a1')}
        />
      );
    default:
      return null;
  }
};
