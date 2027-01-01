import { GetFamilyMissionsResType } from "src/api/family.types";

export type FamilyTopupValidateRequest = {
    value: number,
    currency: string,
    familyHeadWalletNumber: string,
    familyMemberWalletNumber: string,
    transactionRequestType: 'FAMILY_TOPUP',
  };
  
  export type FeeType = {
    feeAmount: {
      value: number,
    },
    vatAmount: {
      value: number,
    },
  };
  
  export type FamilyTopupValidateResponse = {
    withError: boolean,
    errorCode?: string,
    fees?: Array<FeeType>,
  };
  
  /* ---------- Execute ---------- */
  
  export type FamilyTopupExecuteRequest = {
    familyRequestId: string,
    action: 'APPROVE' | 'CANCEL' | 'REJECT',
    reason?: string,
    reasonCode?: string,
    familyMemberDateOfBirth?: string,
  };
  
  export type FamilyTopupExecuteResponse = {
    withError: boolean,
    errorCode?: string,
    body?: any,
  };

  export type FamilyMissionResType = {
    withError?: boolean,
    errorCode?: string,
    body?: GetFamilyMissionsResType,
  };

  export interface Theme {
    id: number;
    url: string;
  }
  

  export interface CategoryItem {
    key: string;
    label: string;
    color: string;
    icon: string;
    altIcon: string;
    enabled: boolean;
    themes: Theme[];
  }

  /* ---------- Kid Settings / Permissions ---------- */

  export type FamilyPermission = {
    isEnabled: boolean;
    enabled: boolean;
    transactionGroupCode: string;
    outgoingDailyLimit: number;
    outgoingMonthlyLimit: number;
    outgoingWeeklyLimit: number;
    maxOutgoingDailyLimit?: number;
    maxOutgoingMonthlyLimit?: number;
  };

  export type PermissionsMap = Record<string, FamilyPermission>;

  export type GetFamilyPermissionsReq = {
    familyMemberId: string;
  };

  export type GetFamilyPermissionsRes = {
    withError: boolean;
    errorCode?: string;
    familyPermissions: PermissionsMap | null;
  };

  export type UpdateFamilyPermissionsReq = {
    familyMemberId: string;
    familyPermissions: Array<{
      isEnabled: boolean;
      enabled?: boolean;
      outgoingDailyLimit: number;
      outgoingMonthlyLimit: number;
      transactionGroupCode: string;
    }>;
  };

  export type UpdateFamilyPermissionsRes = {
    withError: boolean;
    errorCode?: string;
  };

  export type UpdateFamilyMemberStatusReq = {
    familyMemberConsumerId: string;
    action: 'FREEZE' | 'UNFREEZE';
  };

  export type UpdateFamilyMemberStatusRes = {
    withError: boolean;
    errorCode?: string;
  };

  export type ManageFamilyProfileReq = {
    familyMemberId: string;
    notifyFamilyHead: boolean;
  };

  export type ManageFamilyProfileRes = {
    withError: boolean;
    errorCode?: string;
  };

  export type GetTierDetailsReq = {
    tierId: string;
    allowAllTxnGroups: boolean;
    invalidateCache?: boolean;
  };

  export type AllowedTransactionGroup = {
    transactionGroupCode: string;
    outgoingDailyLimit: number;
    outgoingMonthlyLimit: number;
  };

  export type GetTierDetailsRes = {
    withError: boolean;
    errorCode?: string;
    body: {
      allowedTransactionGroups: AllowedTransactionGroup[];
      outgoingDailyLimit: number;
      outgoingMonthlyLimit: number;
    };
  };