import { PrivateRoutes as PRV_Routes } from 'src/v2/routes/RoutesList';
import { LaborInfoListType } from './apis/types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AllEmployeesChipType } from './screens/allEmployees';
import { SalaryHistoryChipType } from './screens/employeeSalaryHistory';

export interface MusandStackParamList {
    [PRV_Routes.MUSAND.PAY_ALL_SALARIES]: undefined;
    [PRV_Routes.MUSAND.EMPLOYEE_DETAILS]: {
        details: LaborInfoListType;
        userId?: string;
    };
    [PRV_Routes.MUSAND.PAY_EMPLOYEE_SALARY]: {
        details: LaborInfoListType;
        transactionDetails?: any;
    };
    [PRV_Routes.MUSAND.ALL_EMPLOYEES]: {
        chip: AllEmployeesChipType;
        index: number;
    };
    [PRV_Routes.MUSAND.EMPLOYEE_SALARY_HISTORY]: {
        chip: SalaryHistoryChipType;
        index: number;
    };
     [PRV_Routes.MUSAND.BULK_FULL_SALARY]: {
        employees: LaborInfoListType[];
        totalAmountToPay: number;
    };
     [PRV_Routes.MUSAND.SCHEDULED_SALARY_DETAILS]: {
        details: any;
    };
    [PRV_Routes.MUSAND.UPDATE_SCHEDULED_PAYMENT]: {
        scheduledDetails: any;
    };
};
export type Navigation = NativeStackNavigationProp<MusandStackParamList>;
