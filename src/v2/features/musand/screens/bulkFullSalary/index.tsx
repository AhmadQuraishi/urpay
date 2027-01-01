import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ScreenWithMultiSteps from 'src/v2/components/templates/screens/screenWithMultiSteps';
import EmployeesList from '../bulkFullSalary/steps/employeesList';
import Confirmation from '../bulkFullSalary/steps/confirmation';
import AddSalaries from '../bulkFullSalary/steps/addSalaries';
import VerificationCode from '../bulkFullSalary/steps/verificationCode';
import Success from '../bulkFullSalary/steps/success';
import { createFlowContext } from 'src/v2/components/templates/screens/screenWithMultiSteps';
import { LaborInfoListType } from '../../apis/types';
import { BulkFullSalaryScreens } from '../../constants';
import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import PaymentSummary, { PaymentStatus } from './steps/paymentsSummary';

type BulkFullSalarySteps = (typeof BulkFullSalaryScreens)[keyof typeof BulkFullSalaryScreens];

export type ValuesType = {
  currentStep: number;
  canGoPrev?: boolean;
  canGoNext?: boolean;
  mappedCellViewData?: ICellViewProps[];
  transactionLabel?: string;
  hasFailedPayments?: boolean;
  successfulPaymentsCount?: number;
  failedPaymentsCount?: number;
  paymentStatusChip?: PaymentStatus;
  [key: string]: any;
};

export type EmployeeSalarySharedState = {
  items: LaborInfoListType[];
  totalAmountToPay: number;
  values: ValuesType;
  setValues: React.Dispatch<React.SetStateAction<ValuesType>>;
};

export const BulkFullSalaryFlowContext = createFlowContext<BulkFullSalarySteps, EmployeeSalarySharedState>();

const Stack = createStackNavigator();

const BulkFullSalary = ({ route }) => {
  const { employees, totalAmountToPay } = route?.params;

  const mappedCellViewData = employees?.map((item) => ({
    id: item?.laborID?.toString() || '',
    title: item?.laborName || '',
    subtitle: item?.occupationNameEn || '',
    amount: item?.payrollAmt?.toString() || 0,
    avatar: {
      badgeIconName: 'UrpayBadge',
      size: 'small',
      text: item?.laborName ? item.laborName : '',
      imageName: item?.image || '',
    },
  } as ICellViewProps));


  const [values, setValues] = React.useState<ValuesType>(
    {
      currentStep: 0, 
      mappedCellViewData, 
      items: employees,
      totalAmountToPay
    });

  return (
    <ScreenWithMultiSteps
      states={{
        values,
        setValues,
      }}
      initialScreen={BulkFullSalaryScreens.EMPLOYEES_LIST}
      screenNames={[
        BulkFullSalaryScreens.EMPLOYEES_LIST,
        BulkFullSalaryScreens.ADD_SALARIES,
        BulkFullSalaryScreens.CONFIRMATION,
        BulkFullSalaryScreens.VERIFICATION_CODE,
        BulkFullSalaryScreens.SUCCESS,
        BulkFullSalaryScreens.PAYMENT_SUMMARY
      ]}
      context={BulkFullSalaryFlowContext}
    >
      <Stack.Screen name={BulkFullSalaryScreens.EMPLOYEES_LIST} component={EmployeesList} />
      <Stack.Screen name={BulkFullSalaryScreens.CONFIRMATION} component={Confirmation} />
      <Stack.Screen name={BulkFullSalaryScreens.ADD_SALARIES} component={AddSalaries} />
      <Stack.Screen name={BulkFullSalaryScreens.VERIFICATION_CODE} component={VerificationCode} />
      <Stack.Screen name={BulkFullSalaryScreens.SUCCESS} component={Success} />
      <Stack.Screen name={BulkFullSalaryScreens.PAYMENT_SUMMARY} component={PaymentSummary} />
    </ScreenWithMultiSteps>
  );
};

export default BulkFullSalary;

