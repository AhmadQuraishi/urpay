import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ScreenWithMultiSteps from 'src/v2/components/templates/screens/screenWithMultiSteps';
import ScheduleSalary from './steps/scheduleSalary';
import Confirmation from './steps/confirmation';
import VerificationCode from './steps/verificationCode';
import Success from './steps/success';

import { createFlowContext } from 'src/v2/components/templates/screens/screenWithMultiSteps';
import { LaborInfoListType } from '../../apis/types';
import { ScheduleSalaryScreens } from '../../constants';

type ScheduleSalarySteps = (typeof ScheduleSalaryScreens)[keyof typeof ScheduleSalaryScreens];

type AllInfoType = {
  deductionAmount?: number;
  numberOfMonths?: number;
  salaryStartDate?: string;
  [key: string]: any;
};

type PaySalaryDetailsType = {
  [key: string]: any;
};

export type ValuesType = {
  currentStep: number;
  canGoPrev?: boolean;
  canGoNext?: boolean;
  allInfo?: AllInfoType;
  paySalaryDetails?: PaySalaryDetailsType;
  referenceNumber?: string;
  urpayReference?: string;
  isScheduled?: boolean;
  deductedSalaryAmountAfter?: number;
  [key: string]: any;
};

export type ScheduleSalarySharedState = {
  item: LaborInfoListType;
  values: ValuesType;
  setValues: React.Dispatch<React.SetStateAction<ValuesType>>;
};

export const ScheduleSalaryFlowContext = createFlowContext<ScheduleSalarySteps, ScheduleSalarySharedState>();

const Stack = createStackNavigator();

const ScheduleEmployeeSalary = ({ route }) => {
  const { details, transactionDetails, index } = route?.params;
  const [values, setValues] = React.useState<ValuesType>();

  return (
    <ScreenWithMultiSteps
      states={{
        item: details,
        transactionDetails,
        index,
        values,
        setValues,
      }}
      initialScreen={ScheduleSalaryScreens.SCHEDULE_SALARY}
      screenNames={[
        ScheduleSalaryScreens.SCHEDULE_SALARY,
        ScheduleSalaryScreens.CONFIRMATION,
        ScheduleSalaryScreens.VERIFICATION_CODE,
        ScheduleSalaryScreens.SUCCESS
      ]}
      context={ScheduleSalaryFlowContext}
    >
      <Stack.Screen name={ScheduleSalaryScreens.SCHEDULE_SALARY} component={ScheduleSalary} />
      <Stack.Screen name={ScheduleSalaryScreens.CONFIRMATION} component={Confirmation} />
      <Stack.Screen name={ScheduleSalaryScreens.VERIFICATION_CODE} component={VerificationCode} />
      <Stack.Screen name={ScheduleSalaryScreens.SUCCESS} component={Success} />
    </ScreenWithMultiSteps>
  );
};

export default ScheduleEmployeeSalary;

