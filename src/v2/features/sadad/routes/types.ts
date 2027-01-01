import {NativeStackNavigationProp} from '@react-navigation/native-stack';

import {
  SadadBillDetailsResType,
  SadadBillersListType,
  SadadBillerType,
  SadadSavedBillType,
  SadadScheduledConfigT,
} from 'src/v2/features/sadad/api/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {MergedBillT, ScheduleRouteT} from 'src/v2/features/sadad/util';

export type SadadBillsStackParamList = {
  [PrivateRoutes.SADAD.ADD_BILL.CATEGORIES]: undefined;
  [PrivateRoutes.SADAD.ADD_BILL.BILLERS]: {
    billers: SadadBillersListType;
  };
  [PrivateRoutes.SADAD.ADD_BILL.FORM]: {
    billerId: string;
    bill?: MergedBillT;
    isScheduleFlow?: boolean;
  };
  [PrivateRoutes.SADAD.ADD_BILL.CONFIRMATION]: {
    bill: MergedBillT;
    provider: SadadBillerType;
  };
  [PrivateRoutes.SADAD.ADD_BILL.SUCCESS]: {
    bill: MergedBillT;
    provider: SadadBillerType;
  };
  [PrivateRoutes.SADAD.BILL_DETAILS]: {
    bill: SadadSavedBillType;
    provider: SadadBillerType;
  };
  [PrivateRoutes.SADAD.EDIT_BILL]: {
    bill: SadadSavedBillType;
    provider: SadadBillerType;
  };
  [PrivateRoutes.SADAD.SELECT_AMOUNT]: {
    bill: MergedBillT;
    provider: SadadBillerType;
  };
  [PrivateRoutes.SADAD.ENTER_AMOUNT]: {
    bill: MergedBillT;
    provider: SadadBillerType;
  };
  [PrivateRoutes.SADAD.PAY_BULK_BILLS]: {
    bills: MergedBillT[];
  };
  [PrivateRoutes.SADAD.PAY_CONFIRMATION]: {
    bills: Array<
      SadadSavedBillType &
        SadadBillDetailsResType & {
          provider: SadadBillerType;
          billEntered: string;
        }
    >;
  };
  [PrivateRoutes.SADAD.OTP]: {
    xPaymentSignature: string;
    totalAmount: number;
    bills: Array<
      MergedBillT & {
        provider: SadadBillerType;
      }
    >;
  };
  [PrivateRoutes.SADAD.SUCCESS]: {
    bills: Array<
      MergedBillT & {
        provider: SadadBillerType;
      }
    >;
  };
  [PrivateRoutes.SADAD.SCHEDULE.CONFIG]: {
    bill: MergedBillT;
    config?: SadadScheduledConfigT;
  };
  [PrivateRoutes.SADAD.SCHEDULE.AMOUNT]: {
    bill: MergedBillT;
    callback: any;
    initialValue?: string;
  };
  [PrivateRoutes.SADAD.SCHEDULE.CONFIRMATION]: ScheduleRouteT;
  [PrivateRoutes.SADAD.SCHEDULE.OTP]: ScheduleRouteT;
  [PrivateRoutes.SADAD.SCHEDULE.SUCCESS]: ScheduleRouteT;
  [PrivateRoutes.SADAD.SCHEDULE.DETAILS]: {bill: MergedBillT};
  [PrivateRoutes.SADAD.SCHEDULE.DASHBOARD]: undefined;
  [PrivateRoutes.SADAD.SCHEDULE.BILLS]: undefined;
  [PrivateRoutes.SADAD.SCHEDULE.TRANSACTIONS]: {config: SadadScheduledConfigT};
};

export type SadadNavigationProp =
  NativeStackNavigationProp<SadadBillsStackParamList>;
