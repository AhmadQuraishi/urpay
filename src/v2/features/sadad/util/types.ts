import {
  SadadBillDetailsResType,
  SadadBillerType,
  SadadBillRecordType,
  SadadBulkValidateResPaymentObjType,
  SadadSavedBillType,
} from 'src/v2/features/sadad/api/types';
import {ORDER_BY, SORT_BY} from 'src/v2/features/sadad/util/constants';
import type {ScheduleFieldsT} from 'src/v2/features/sadad/components/scheduleFields/types';

export type MappedBillType = SadadSavedBillType &
  SadadBulkValidateResPaymentObjType & {
    priceWithVat: number;
    provider?: SadadBillerType;
  };

export type MergedBillT = SadadSavedBillType &
  SadadBillDetailsResType & {
    billEntered?: string;
  } & Partial<SadadBillRecordType>;

export type ScheduleRouteT = {
  bill: MergedBillT;
  maximumAmount: number;
  allowPartialPayment?: boolean;
  frequencyInfo: ScheduleFieldsT;
  paymentId?: string;
};

export type SortByT = (typeof SORT_BY)[keyof typeof SORT_BY];
export type OrderByT = (typeof ORDER_BY)[keyof typeof ORDER_BY];

export type SortT = {sortBy: SortByT; orderBy: OrderByT};
