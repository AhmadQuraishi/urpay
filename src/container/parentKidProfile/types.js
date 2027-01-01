//@flow

import getTestId from 'urpay/utils/getTestId';
import type {TransactionGroupCodeType} from '../../api/family.types';

export type PermissionsType = {
  [key: TransactionGroupCodeType]: {
    isEnabled: boolean,
    enabled: boolean,
    outgoingMonthlyLimit: number,
    outgoingDailyLimit: number,
    maxOutgoingDailyLimit: number,
    maxOutgoingMonthlyLimit: number,
    transactionGroupCodeType: TransactionGroupCodeType,
    monthlyLimit?: MonthlyLimit,
    dailyLimit?: DailyLimit,
    transactionGroupCode: string,
  },
};

export type MonthlyLimit = {
  monthlyMax: number,
  monthlySet: number,
};

export type DailyLimit = {
  dailyMax: number,
  dailySet: number,
};

export type ConfigPermission = {
  label: string,
  subText: string,
  value: string,
  action: (value: boolean) => Promise<void> | void,
  isEnabled: boolean,
  type: TransactionGroupCodeType,
  monthlyLimit?: MonthlyLimit,
  dailyLimit?: DailyLimit,
};

export type ConfigType = {
  permissions: PermissionsType,
  configPermissions: ConfigPermission[],
  loading: boolean,
};

export type UsePermissionResponseType = {
  updatePermissionAPI: (
    type: TransactionGroupCodeType,
    status: boolean
  ) => Promise<void>,
  getPermissionsAPI: () => Promise<void>,
  permissions: PermissionsType,
  loading: boolean,
  updateLimit: (
    type: TransactionGroupCodeType,
    limit: {outgoingMonthlyLimit: number, outgoingDailyLimit: number}
  ) => Promise<void>,
  configPermissions: ConfigPermission[],
};
