// @flow

import getTestId from 'urpay/utils/getTestId';
import type {
  GetUserExpenseGroupBalanceDetailsItem,
  GetUserExpenseGroupsType,
} from '../../features/Qatta/api/splitwise.types';

export type Member = {
  memberId: string,
  groupId: string,
  nickName: string,
  mobile: string,
  userPartyId: string,
};
export type GroupDetailsType = {
  groupBalanceDetails: GetUserExpenseGroupsType,
  settleList: GetUserExpenseGroupBalanceDetailsItem[],
  sendReminderList: GetUserExpenseGroupBalanceDetailsItem[],
};
export type GroupMemberType = {
  groupId: string,
  groupName: string,
  groupAvatar: string,
  groupCurrency: string,
  groupOwnerPartyId: string,
  groupMembersList: Member[],
};
export type ExpandGroupSlider = {
  item: GroupType,
  TitleSetter: (title: string) => void,
  activeStepSetter: (page: number) => void,
  getGroups: () => void,
  updateButtons: (condition: boolean) => void,
  getCurrentDetails: () => GroupDetailsType,
  groupStatusUpdater: () => void,
  setOriginalGroup: (group: any) => void,
  isInOriginalGroup: (group: any) => boolean,
};
export type GroupType = {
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
  groupStatus: 'ACTIVE' | 'CLOSED' | 'INACTIVE',
  groupType: string,
  memberId: string,
};

export type ExpenseType = {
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
  groupId: string,
  share: {
    expenseId: string,
    groupId: string,
    payToPartyId: string,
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
  }[],
  userAmount?: string,
};
