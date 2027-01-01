import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ScreenWithMultiSteps from 'src/v2/components/templates/screens/screenWithMultiSteps';
import Confirmation from './steps/confirmation';
import VerificationCode from './steps/verificationCode';
import Success from './steps/success';

import EmployeeSalary from './steps/employeeSalary';
import { createFlowContext } from 'src/v2/components/templates/screens/screenWithMultiSteps';
import { LaborInfoListType } from '../../apis/types';
import { EmployeeSalaryScreens } from '../../constants';

type EmployeeSalarySteps = (typeof EmployeeSalaryScreens)[keyof typeof EmployeeSalaryScreens];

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
  deductedSalaryAmountAfter?: number;
  [key: string]: any; 
};

export type EmployeeSalarySharedState = {
  item: LaborInfoListType;
  values: ValuesType;
  setValues: React.Dispatch<React.SetStateAction<ValuesType>>;
};

export const EmployeeSalaryFlowContext = createFlowContext<EmployeeSalarySteps, EmployeeSalarySharedState>();

const Stack = createStackNavigator();

const PayEmployeeSalary = ({ route }) => {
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
      initialScreen={EmployeeSalaryScreens.EMPLOYEE_SALARY}
      screenNames={[
        EmployeeSalaryScreens.EMPLOYEE_SALARY,
        EmployeeSalaryScreens.CONFIRMATION,
        EmployeeSalaryScreens.VERIFICATION_CODE,
        EmployeeSalaryScreens.SUCCESS
      ]}
      context={EmployeeSalaryFlowContext}
    >
      <Stack.Screen name={EmployeeSalaryScreens.EMPLOYEE_SALARY} component={EmployeeSalary} />
      <Stack.Screen name={EmployeeSalaryScreens.CONFIRMATION} component={Confirmation} />
      <Stack.Screen name={EmployeeSalaryScreens.VERIFICATION_CODE} component={VerificationCode} />
      <Stack.Screen name={EmployeeSalaryScreens.SUCCESS} component={Success} />
    </ScreenWithMultiSteps>
  );
};

export default PayEmployeeSalary;

