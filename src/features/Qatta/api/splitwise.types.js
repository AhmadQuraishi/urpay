// @flow

import type {APIResponseType} from 'src/util/types';
import {
  QATTA_GROUP,
  EXPENSE_SPLIT_METHOD,
  MEMBER_STATUS,
  GROUP_STATUS,
  CLOSE_EXPENDSE_GROUP_STATUS,
  EXPENCE_GROUP_BALANCE_RECORD,
  GROUP_EXPENSE_SHARES_OUTPUT,
  EXPENSE_GROUPS_BALLANCE_OUTPUT,
  EXPENSE_SETTELMENT,
  EXPENSE_STATUSE,
  SHARE_STATUSE,
  SHARE_STATUSE_CATEGORY,
  GROUP_STATUS_CATEGORY,
} from '../constants';
export interface ExpensesInterface {
  createExpenseGroup(
    req: CreateExpenseGroupReqType
  ): Promise<{body: CreateExpenseGroupResType} & APIResponseType>;

  createExpenseShares(
    req: CreateExpenseSharesReqType
  ): Promise<{body: CreateExpenseSharesResType} & APIResponseType>;

  closeExpenseGroup(
    req: CloseExpenseGroupReqType
  ): Promise<{body: CloseExpenseGroupResType} & APIResponseType>;

  getExpenseGroupMembers(
    req: GetExpenseGroupMembersReqType
  ): Promise<{body: GetExpenseGroupMembersResType} & APIResponseType>;

  getUserExpenseGroupsWithBalance(
    req: GetUserExpenseGroupsWithBalanceReqType
  ): Promise<{body: GetUserExpenseGroupsWithBalanceResType} & APIResponseType>;

  getUserExpenseGroupBalanceDetails(
    req: GetUserExpenseGroupBalanceDetailsReqType
  ): Promise<
    {body: GetUserExpenseGroupBalanceDetailsResType} & APIResponseType,
  >;

  getUserGroupExpenseSharesList(
    req: GetUserGroupExpenseSharesListReqType
  ): Promise<{body: GetUserGroupExpenseSharesListResType} & APIResponseType>;

  settleExpenseShare(
    req: SettleExpenseShareReqType
  ): Promise<{body: SettleExpenseShareResType} & APIResponseType>;

  addMemberToExpenseGroup(
    req: AddMemberToExpenseGroupReqType
  ): Promise<{body: AddMemberToExpenseGroupResType} & APIResponseType>;

  getAllGroupsWithBalance(
    req: GetAllGroupsWithBalanceReqType
  ): Promise<{body: GetAllGroupsWithBalanceResType} & APIResponseType>;

  sendExpenseReminder(
    req: SendExpenseReminderReqType
  ): Promise<{body: SendExpenseReminderResType} & APIResponseType>;

  executeMoneyTransfar(
    req: ExecuteMoneyTransfarReqType
  ): Promise<{body: ExecuteMoneyTransfarResType} & APIResponseType>;

  executeMoneyTransferNetSettlement(
    req: ExecuteMoneyTransferNetSettlementReqType
  ): Promise<
    {body: ExecuteMoneyTransferNetSettlementResType} & APIResponseType,
  >;

  checkTransactionSplitShare(
    req: CheckTransactionSplitShareReqType
  ): Promise<{body: CheckTransactionSplitShareResType} & APIResponseType>;

  editExpenseShares(
    req: EditExpenseSharesReqType
  ): Promise<{body: EditExpenseSharesResType} & APIResponseType>;

  leaveGroup(
    req: LeaveGroupReqType
  ): Promise<{body: LeaveGroupResType} & APIResponseType>;

  showLeaveOptionForCreator(
    req: ShowLeaveOptionForCreatorReqType
  ): Promise<{body: ShowLeaveOptionForCreatorResType} & APIResponseType>;

  processExpenseSettlementRequest(
    req: ProcessExpenseSettlementRequestReqType
  ): Promise<{body: ProcessExpenseSettlementRequestResType} & APIResponseType>;

  walletToWalletStatusInquiry(
    req: WalletToWalletStatusInquiryReqType
  ): Promise<{body: WalletToWalletStatusInquiryResType} & APIResponseType>;
}

export type QattaGroupType = $Values<typeof QATTA_GROUP>;

export type CreateExpenseGroupReqType = {
  groupAvatar: string,
  groupCurrency: string,
  groupName: string,
  groupType: QattaGroupType,
};

export type CreateExpenseGroupResType = {
  id: string,
};

export type AddMemberToExpenseGroupReqType = {
  addMembersList: {
    memberType: string,
    mobile: string,
    nickName: string,
    userPartyId: string,
  }[],
  groupId: string,
};
export type AddMemberToExpenseGroupResType = {
  membersDetails: {
    memberId: string,
    groupId: string,
    nickName: string,
    mobile: string,
    userPartyId: string,
    userWalletId: string,
    memberStatus: string,
    requestId: string,
    requestStatus: string,
    memberCategory: string,
    memberType: string,
  }[],
};
export type ExpenseSplitMethodType = $Values<typeof EXPENSE_SPLIT_METHOD>;
export type CreateExpenseSharesReqType = {
  expenseAmount: number,
  expenseCategory: string,
  expenseCurrency: string,
  expenseDateTime: string,
  expenseDescription: string,
  expenseName: string,
  expensePaidByPartyId: string,
  expenseReceipt: string,
  expenseSplitMethod: ExpenseSplitMethodType,
  expenseTransactionId: string,
  expenseCreatedByMobileNumber: string,
  expenseCreatedByWalletNumber: string,
  expensePaidByMobileNumber: string,
  sharesList: {
    shareGroupId: string,
    shareAmount: number,
    shareCurrency: string,
    sharePartyId: string,
    sharePayToPartyId: string,
    sharePercentage: number,
    shareSharesNumber: number,
    shareMobileNumber: string,
  }[],
  groupId: string,
};

export type CreateExpenseSharesResType = {
  id: string,
};

export type CloseExpenseGroupReqType = {
  groupId: string,
};

export type CloseExpenseGroupStatus = $Values<
  typeof CLOSE_EXPENDSE_GROUP_STATUS,
>;

export type CloseExpenseGroupResType = {
  status: CloseExpenseGroupStatus,
};

export type MemberStatusType = $Values<typeof MEMBER_STATUS>;
export type GetExpenseGroupMembersReqType = {
  groupId: string,
  memberStatus: MemberStatusType,
  leaveFlag: boolean,
};

export type GetExpenseGroupMembersResType = {
  members: {
    groupId: string,
    memberCategory: string,
    memberId: string,
    memberStatus: string,
    memberType: string,
    mobile: string,
    nickName: string,
    requestId: string,
    requestStatus: string,
    userPartyId: string,
  }[],
};

export type ExpenseGroupsWithBalanceOutputType = $Values<
  typeof EXPENSE_GROUPS_BALLANCE_OUTPUT,
>;

export type GetUserExpenseGroupsWithBalanceReqType = {
  offset: number,
  limit: number,
  outputType: ExpenseGroupsWithBalanceOutputType,
  groupStatus?: GroupStatusType[],
};
export type GetUserExpenseGroupsWithBalanceResType = {
  allGroupsBalanceAmountOwe: number,
  allGroupsBalanceAmountOwed: number,
  individualGroup: {
    groupId: string,
    groupName: string,
    groupType: string,
    groupAvatar: string,
    groupCurrency: string,
    groupBalanceAmount: number,
    groupBalanceStatus: string,
    groupBalanceAmountOwe: number,
    groupBalanceAmountOwed: number,
    memberId: string,
    groupCount: number,
  },
  count: number,
  groups: GetUserExpenseGroupsType[],
};
export type GroupStatusType = $Values<typeof GROUP_STATUS>;

export type GetUserExpenseGroupsType = {
  groupAvatar: string,
  groupBalanceAmount?: number,
  groupBalanceAmountOwe?: number,
  groupBalanceAmountOwed?: number,
  groupBalanceStatus?: string,
  groupCurrency: string,
  groupCount: string,
  groupId: string,
  groupMembersList?: GroupMemberItemType[],
  groupName: string,
  groupOwnerPartyId: string,
  groupStatus?: GroupStatusType,
  groupType: string,
  memberId?: string,
};
export type GroupMemberItemType = {
  groupId: string,
  memberId: string,
  mobile: string,
  nickName: string,
  userPartyId: string,
  memberType: string,
  leaveFlag: boolean,
};

export type ExpenceGroupBalanceRecordType = $Values<
  typeof EXPENCE_GROUP_BALANCE_RECORD,
>;

export type GetUserExpenseGroupBalanceDetailsReqType = {
  groupId: string,
  recordType: ExpenceGroupBalanceRecordType,
  allMembers: boolean,
};
export type ExecuteMoneyTransferNetSettlementResType = {};
export type ExecuteMoneyTransferNetSettlementReqType = {
  groupId: string,
  expenseId: string,
  expenseSharesList: ExecuteMoneyTransferNetSettlementReqTypEexpenseSharesListItem[],
};
export type ExecuteMoneyTransferNetSettlementReqTypEexpenseSharesListItem = {
  userOwesPartyId: string,
  owesAmount: number,
  owesAmountCurrency: string,
  userOwesToPartyId: string,
};

// made it this way so  Item  can be used in containers
export type GetUserExpenseGroupBalanceDetailsResType = {
  balanceDetails: GetUserExpenseGroupBalanceDetailsItem[],
  requesterGroupMember: RequesterGroupMemberType,
};
export type GetUserExpenseGroupBalanceDetailsItem = {
  firstNickName: string,
  firstPartyId: string,
  owedAmount: number,
  owedAmountCurrency: string,
  netResultCurrency: string,
  owesAmount: number,
  owesAmountCurrency: string,
  netResultAmount: number,
  recordType: ExpenceGroupBalanceRecordType,
  secondMobile: string,
  secondNickName: string,
  secondPartyId: string,
};
export type RequesterGroupMemberType = {
  groupBalanceAmount: number,
  groupBalanceAmountOwe: number,
  groupBalanceAmountOwed: number,
  groupBalanceStatus: string,
  groupId: string,
  leaveFlag: boolean,
  memberCategory: string,
  memberId: string,
  memberStatus: string,
  memberType: string,
  mobile: string,
  nickName: string,
  profilePicture: string,
  requestId: string,
  requestStatus: string,
  userPartyId: string,
};
export type GroupExpenseSharesOutputType = $Values<
  typeof GROUP_EXPENSE_SHARES_OUTPUT,
>;
export type GetUserGroupExpenseSharesListReqType = {
  expenseId?: string,
  expenseSharesStatus?: string,
  outputType: GroupExpenseSharesOutputType,
  groupId: string,
  limit: number,
  offset: number,
};

export type GetUserGroupExpenseSharesListResType = {
  count: number,
  expenses: GetUserGroupExpenseSharesListExpenseItem[],
};
export type GetUserGroupExpenseSharesListExpenseItem = {
  expenseAmount: number,
  expenseCategory: string,
  expenseCreatedByNickname: string,
  expenseCreatedByPartyId: string,
  expenseCurrency: string,
  expenseDateTime: string,
  expenseDescription: string,
  expenseId: string,
  expenseName: string,
  expensePaidByNickname: string,
  expensePaidByPartyId: string,
  expenseSplitMethod: string,
  expensePaidByPartyMobile: string,
  groupId: string,
  isEditable: boolean,
  shares: GetUserGroupExpenseSharesListItem[],
  userAmount?: string,
};
export type GetUserGroupExpenseSharesListItem = {
  expenseId: string,
  groupId: string,
  payToPartyId: string,
  sharePartyMobile: string,
  payToPartyNickname: string,
  settledDateTime: string,
  shareAmount: number,
  shareCurrency: string,
  shareId: string,
  sharePartyId: string,
  sharePartyNickname: string,
  sharePercentage: number,
  shareSettled: boolean,
  shareSharesNumber: number,
  payToPartyMobile: string,
  payToMobile: string,
  shareMobile: string,
};
export type SettleExpenseShareReqType = {
  groupId: string,
  sharePartyId: string,
  expenseId: string,
  shareMobile: string,
  shareId: string,
};

export type SettleExpenseShareResType = {
  processId: string,
};

export type GetAllGroupsWithBalanceReqType = {
  outputType: ExpenseGroupsWithBalanceOutputType,
};

export type GetAllGroupsWithBalanceResType = {
  groups: {
    groupAvatar: string,
    groupBalanceAmount: number,
    groupBalanceAmountOwe: number,
    groupBalanceAmountOwed: number,
    groupBalanceStatus: string,
    groupCurrency: string,
    groupId: string,
    groupMembersList: {
      groupId: string,
      memberId: string,
      mobile: string,
      nickName: string,
      userPartyId: string,
    }[],
    groupName: string,
    groupOwnerPartyId: string,
    groupStatus: GroupStatusType,
    groupType: string,
    memberId: string,
  }[],
};
export type SendExpenseReminderReqType = {
  groupId: string,
  expenseId: string,
  shares: string[],
};
export type SendExpenseReminderItemType = {
  userOwesPartyId: string,
  owesAmount: number,
  owesAmountCurrency: 'SAR',
  userOwesToPartyId: string,
  userOwesMobileNumber: string,
  userOwesToMobileNumber: string,
};
export type SendExpenseReminderResType = {};

export type ExecuteMoneyTransfarReqType = {
  groupId: string,
  userOwesPartyId: string,
  owesAmount: number,
  owesAmountCurrency: string,
  userOwesToPartyId: string,
  userOwesMobileNumber: string,
  userOwesToMobileNumber: string,
};

export type CheckTransactionSplitShareReqType = {
  transactionId: string,
  transactionRequestType: string,
};

export type CheckTransactionSplitShareResType = {
  alreadySplitted: boolean,
  showSplit: boolean,
  transactionTypeAllowedSplit: boolean,
};

export type ExecuteMoneyTransfarResType = {};
export type EditExpenseSharesReqType = {
  expenseAmount: number,
  expenseCategory: string,
  expenseCurrency: string,
  expenseDateTime: string,
  expenseDescription: string,
  expenseId: string,
  expenseName: string,
  expensePaidByMobile: string,
  expensePaidByPartyId: string,
  expenseReceipt: string,
  expenseSplitMethod: string,
  expenseTransactionId: string,
  sharesList: EditExpenseSharesListItem[],
};
export type EditExpenseSharesListItem = {
  shareAmount: number,
  shareCurrency: string,
  shareMobile: string,
  sharePartyId: string,
  sharePayToMobile: string,
  sharePayToPartyId: string,
  sharePercentage: number,
  shareSharesNumber: number,
};
export type EditExpenseSharesResType = {};

export type LeaveGroupReqType = {
  groupId: string,
  confirmLeave: boolean,
};

export type LeaveGroupResType = {
  canLeave: boolean,
};

export type ShowLeaveOptionForCreatorReqType = {
  groupId: string,
};

export type ShowLeaveOptionForCreatorResType = {
  expensesSetteled: boolean,
};

export type ExepnseSettelmentType = $Values<typeof EXPENSE_SETTELMENT>;
export type ProcessExpenseSettlementRequestReqType = {
  expenseSettlementType: ExepnseSettelmentType,
  expenseId: string,
  groupId: string,
};

export type ProcessExpenseSettlementRequestResType = {
  status: string,
};

export type WalletToWalletStatusInquiryReqType = {
  processId: string,
};

export type WalletToWalletStatusInquiryResType = {
  process: {
    otherMobile: string,
    otherNickName: string,
    otherPartyId: string,
    subprocessId: string,
    subProcesses: SubProcessesType[],
  },
};

export type SubProcessesType = {
  otherNickName: string,
  otherPartyId: string,
  otherMobile: string,
  subprocessId: string,
  currencies: SubProcessesCurrencyType,
};

export type SubProcessesCurrencyType = {
  [currency: 'SAR']: {
    subprocessStatus: string,
    errorCode: string,
    walletToWalletTransactionId: string,
    amount: number,
  },
};
export type ExpenseStatusType = $Values<typeof EXPENSE_STATUSE>;
export type ShareStatusType = $Values<typeof SHARE_STATUSE>;
export type getSentExpenseSharesReqType = {
  expenseId: string,
  groupId: string,
  shareStatusCategory?: ShareStatusCategoryType,
  showExpenseSummary?: boolean,
  invalidateCache?: boolean,
};

export type SentExpense = {
  expenseAmount: number,
  expenseCreationTimestamp: string,
  expenseIconId?: string,
  expenseId: string,
  expenseName: string,
  expenseStatus: ExpenseStatusType,
  lastReminderTimestamp?: string,
  paidByMemberId?: string,
  payToShareAmount: number,
};

export type SentExpenseShare = {
  isNameMasked?: boolean,
  lastReminderTimestamp?: string,
  memberFirstName?: string,
  memberId?: string,
  memberLastName?: string,
  memberMobile?: string,
  memberNickName?: string,
  memberPartyId?: string,
  memberPartyProfilePicture?: string,
  shareAmount: number,
  shareId: string,
  shareStatus: ShareStatusType,
  shareStatusCategory: ShareStatusCategoryType,
  shareStatusTimestamp?: string,
};

export type getSentExpenseSharesResType = {
  sentExpense: SentExpense,
  sentExpenseShares: SentExpenseShare[],
};
export type SubProcessesCurrencyKeyType = 'SAR';

// Get Sent Group Expenses types
export type GetSentExpensesReqType = {
  groupId: string,
  expenseStatus: string,
  limit: number,
  offset: number,
  withExtraInfo: boolean,
  invalidateCache?: boolean,
};
export type GetReceivedExpenseSharesReqType = {
  groupId: string,
  expenseId: string,
  invalidateCache?: boolean,
};
export type GetReceivedExpenseSharesResType = {
  bulkTransactionId: string,
  expenseAmount: number,
  expenseCreationTimestamp: string,
  expenseId: string,
  expenseName: string,
  expenseStatus: ExpenseStatusType,
  externalTransactionId: string,
  isPayToNameMasked: true,
  lastReminderTimestamp: string,
  otherShares: {
    shareAmount: number,
    shareId: string,
    shareStatus: ShareStatusType,
    shareStatusCategory: ShareStatusCategoryType,
  }[],
  payToFirstName: string,
  payToLastName: string,
  payToMemberId: string,
  payToMobile: string,
  payToNickName: string,
  payToPartyId: string,
  payToPartyProfilePicture: string,
  payToShareAmount: number,
  payToWalletNumber: string,
  shareAmount: number,
  shareId: string,
  shareMemberId: string,
  shareStatus: ShareStatusType,
  shareStatusCategory: ShareStatusCategoryType,
  shareStatusTimestamp: string,
  transactionId: string,
  transactionInitiationTimestamp: string,
  transactionStatusCode: string,
};
export type SentExpenseQatta = {
  expenseAmount: number,
  expenseCreationTimestamp: string,
  expenseIconId: string,
  expenseId: string,
  expenseName: string,
  expenseStatus: ExpenseStatusType,
  lastReminderTimestamp: string,
  paidByMemberId: string,
  payToShareAmount: number,
};
export type GetSentExpensesResType = {
  sentExpense: SentExpenseQatta,
};
export type ValidateGroupMemberMobileReqType = {
  groupId?: string,
  memberMobileNumber: string,
};

export type CreateNewExpenseWithinExpenseGroupReqType = {
  groupId: string,
  expenseAmount: number,
  expenseIconId?: string,
  expenseName: string,
  expenseTransactionId?: string,
  payToShareAmount: number,
  shares: Pick<
    SentExpenseShare,
    'memberId' | 'memberMobile' | 'memberNickName' | 'shareAmount',
  >[],
};

export type ValidateGroupMemberMobileResType = {
  memberFirstName: string,
  memberLastName: string,
  memberPartyProfilePicture: string | null,
};

// Get Sent Group Expenses types
export type GetReceivedExpensesReqType = {
  groupId: string,
  expenseStatus: string,
  limit: number,
  offset: number,
  withExtraInfo: Boolean,
  shareStatusCategory: string,
  invalidateCache?: boolean,
};

export type ShareStatusCategoryType = $Values<typeof SHARE_STATUSE_CATEGORY>;
export type ReceivedExpenseQatta = {
  expenseCreationTimestamp: string,
  expenseId: string,
  expenseName: string,
  isNameMasked: boolean,
  lastReminderTimestamp: string,
  payToFirstName: string,
  payToLastName: string,
  payToMemberId: string,
  payToMobile: string,
  payToPartyId: string,
  payToPartyProfilePicture: string,
  payToWalletNumber: string,
  shareAmount: number,
  shareId: string,
  shareMemberId: string,
  shareStatus: ShareStatusType,
  shareStatusCategory: ShareStatusCategoryType,
  shareStatusTimestamp: string,
  transactionBulkId: string,
  transactionExternalId: string,
  transactionId: string,
  transactionInitiationTimestamp: string,
  transactionSource: string,
  transactionStatusCode: string,
  transactionStatusDescription: string,
};
export type GetReceivedExpensesResType = {
  receivedShares: ReceivedExpenseQatta,
};

export type GetPayExpenseReqType = {
  groupId: string,
  members: {
    payToAmount: number,
    payToPartyId: string,
    shares: [string],
  },
  totalPayToAmount: number,
  sourceWalletNumber: string,
};
export type GetExpenseGroupMembersList = {
  groupId: string,
  withGroupInfo?: boolean,
};
export type GetPayExpenseResType = {
  bulkTransactionId: string,
  members: {
    payToAmount: number,
    payToPartyId: string,
    paymentStatus: string,
    externalTransactionId: string,
    transactionId: string,
    transactionStatusCode: string,
    transactionInitiationTimestamp: string,
  },
};
export type CreateOwnedExpenseGroupReqType = {
  groupIconId: string,
  groupName: string,
  members: {
    mobile: string,
    nickName: string,
  }[],
};

export type GroupStatusCategoryType = $Values<typeof GROUP_STATUS_CATEGORY>;
export type CreateOwnedExpenseGroupResType = {
  groupId: string,
  expenseGroupInformation: {
    groupCreationTimestamp: string,
    groupIconId: string,
    groupName: string,
    groupStatus: GroupStatusType,
    groupStatusCatagory: GroupStatusCategoryType,
    isGroupOwner: boolean,
  },
  members: CreateOwnedExpenseGroupMember[],
};

export type CreateOwnedExpenseGroupMember = {
  isGroupOwner: boolean,
  isNameMasked: boolean,
  memberFirstName: string,
  memberId: string,
  memberLastName: string,
  memberMobile: string,
  memberNickName: string,
  memberPartyId: string,
  memberPartyProfilePicture: string,
};

export type GetGroupQattaExpensesReqType = {
  groupMemberStatus?: GroupStatusType,
  groupMemberStatusCategory: GroupStatusCategoryType,
  limit: number,
  offset: number,
  withExtraInfo: boolean,
};

export type GetGroupQattaExpenseResType = {
  groupCreationTimestamp: string,
  groupIconId: string,
  groupMemberStatus: GroupStatusType,
  groupMemberStatusCategory: GroupStatusCategoryType,
  groupName: string,
  groupStatus: GroupStatusType,
  groupStatusCatagory: GroupStatusCategoryType,
  isGroupOwner: boolean,
  leaveStatus: boolean,
  groupsCount: number,
  unsettledReceivedSharesTotalAmount: number,
  unsettledSentSharesTotalAmount: number,
  unpaidQattaExists: boolean,
  groupId: string,
};

export type UpdateExpenseGroupReqType = {
  groupId: string,
  request: {
    groupIconId: string,
    groupName: string,
  },
};
export type UpdateExpenseGroupResType = {};
export type RemovedExpenseGroupMemberReqType = {
  groupId: string,
  memberId: string,
  request: {
    Action: string,
  },
};
export type RemovedExpenseGroupMemberResType = {};

export type GetExpenseGroupMembersListResType = {
  expenseGroupInformation?: {
    groupCreationTimestamp?: string,
    groupIconId?: string,
    groupName?: string,
    groupStatus: GroupStatusType,
    groupStatusCatagory: GroupStatusCategoryType,
    isGroupOwner: boolean,
  },
  groupId: string,
  members: {
    isGroupOwner: boolean,
    /**
     * exists in case of urpay user
     */
    isNameMasked?: boolean,

    isMemberValid: boolean,
    /**
     * exists in case of urpay user
     */
    memberFirstName?: string,
    /**
     * memberId will exist only in case of non-individual group
     */
    memberId?: string,
    /**
     * exists in case of urpay user
     */
    memberLastName?: string,
    /**
     * exists in case of non-urpay user
     */
    memberMobile?: string,
    /**
     * exists only to the author of the memberNickName (the author of memberNickName could be group owner in case of non-individual group or expense creator in case of individual group)
     */
    memberNickName?: string,
    /**
     * exists in case of urpay user
     */
    memberPartyId?: string,
    /**
     * exists in case of urpay user
     */
    memberPartyProfilePicture?: string,
  }[],
};

export type AddGroupMemberExpenseReqType = {
  groupId: string,
  member: [
    {
      mobile: string,
      nickName: string,
    },
  ],
};
export type AddGroupMemberExpenseResType = {};
export type CloseGroupMemberExpenseReqType = {
  groupId: string,
  Action: string,
};
export type CloseGroupMemberExpenseResType = {};

export type ValidateCloseGroupMemberExpenseResType = {
  canBeClosedImmediately: boolean,
};

export type rejectReceivedShareReqType = {
  groupId: string,
  shareId: string,
  request: string,
};
export type rejectReceivedShareResType = {};
export type markSharesAsSettledReqType = {
  expenseId: string,
  groupId: string,
  shares: [],
};
export type markSharesAsSettledResType = {};
export type LeaveGroupAsMemberReqType = {
  groupId: string,
  Action: string,
};
export type LeaveGroupAsMemberResType = {};
export type WalletToWalletBulkValidationReqType = {
  sourceWalletNumber: string,
  subWalletToWalletValidateTransfers: [
    {
      amount: {
        currency: string,
        value: number,
      },
      targetWalletNumber: string,
    },
  ],
  transactionRequestType: string,
};
export type WalletToWalletBulkValidationResType = {};

export type BulkSettlementsStatusReqType = {
  groupId: string,
  bulkTransactionId: string,
};
export type BulkSettlementsStatusResType = {};
