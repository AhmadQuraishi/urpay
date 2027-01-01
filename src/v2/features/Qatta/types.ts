export type GetSentExpensesReqType = {
    groupId: string;
    expenseStatus: string;
    limit: number;
    offset: number;
    withExtraInfo: boolean;
    invalidateCache?: boolean;
};

export type SentExpense = {
    expenseAmount: number;
    expenseCreationTimestamp: string;
    expenseIconId?: string;
    expenseId: string;
    expenseName: string;
    expenseStatus: string;
    lastReminderTimestamp?: string;
    paidByMemberId?: string;
    payToShareAmount: number;
};

export type GetSentExpensesResType = {
    sentExpenses: SentExpense[];
    sentExpensesCount?: number;
    unsettledSentSharesTotalAmount?: number;
};

export type GetReceivedExpensesReqType = {
    groupId: string;
    expenseStatus?: string;
    limit: number;
    offset: number;
    withExtraInfo: boolean;
    shareStatusCategory: string;
    invalidateCache?: boolean;
};

export type ReceivedExpense = {
    expenseCreationTimestamp: string;
    expenseIconId?: string;
    expenseId: string;
    expenseName: string;
    isNameMasked: boolean;
    lastReminderTimestamp: string;
    payToFirstName: string;
    payToLastName: string;
    payToMemberId: string;
    payToMobile: string;
    payToPartyId: string;
    payToPartyProfilePicture: string;
    payToWalletNumber: string;
    shareAmount: number;
    shareId: string;
    shareMemberId: string;
    shareStatus: string;
    shareStatusCategory: string;
    shareStatusTimestamp: string;
    transactionBulkId: string;
    transactionExternalId: string;
    transactionId: string;
    transactionInitiationTimestamp: string;
    transactionSource: string;
    transactionStatusCode: string;
    transactionStatusDescription: string;
};

export type GetReceivedExpensesResType = {
    receivedShares: ReceivedExpense[];
    receivedSharesCount?: number;
    unsettledReceivedSharesTotalAmount?: number;
};

export type GetSentExpenseSharesReqType = {
    expenseId: string;
    groupId?: string;
    expenseStatus?: string;
    showExpenseSummary?: boolean;
    invalidateCache?: boolean;
};

export type GetSentExpenseSharesResType = {
    sentExpenseShares: any[]; // Replacing complex nested type with any for now as seen in legacy response, can refine later if needed
    sentExpense: SentExpense;
    canSendReminder: boolean;
};

export type GetReceivedExpenseSharesReqType = {
    expenseId: string;
    groupId?: string;
    invalidateCache?: boolean;
};

export type GetReceivedExpenseSharesResType = {
    receivedExpenseShares: any[]; // Using any to match flexibility or we can define strict types if we know the full shape
    receivedExpense: ReceivedExpense;
};

export type GetUserExpenseGroupsWithBalanceReqType = {
    offset: number;
    limit: number;
    outputType: string;
    memberId?: string;
    groupStatus?: string[];
};

export type GetUserExpenseGroupsWithBalanceResType = {
    allGroupsBalanceAmountOwe: number;
    allGroupsBalanceAmountOwed: number;
    individualGroup: {
        groupId: string;
        groupName: string;
        groupType: string;
        groupAvatar: string;
        groupCurrency: string;
        groupBalanceAmount: number;
        groupBalanceStatus: string;
        groupBalanceAmountOwe: number;
        groupBalanceAmountOwed: number;
        memberId: string;
        groupCount: number;
    };
    count: number;
    groups: GetUserExpenseGroupsType[];
};

export type GroupMemberItem = {
    groupId: string;
    memberId: string;
    mobile: string;
    nickName: string;
    userPartyId: string;
    memberType: string;
    leaveFlag: boolean;
};

export type GetUserExpenseGroupsType = {
    groupAvatar: string;
    groupBalanceAmount?: number;
    groupBalanceAmountOwe?: number;
    groupBalanceAmountOwed?: number;
    groupBalanceStatus?: string;
    groupCurrency: string;
    groupCount: string;
    groupId: string;
    groupMembersList?: GroupMemberItem[];
    groupName: string;
    groupOwnerPartyId: string;
    groupStatus?: string;
    groupType: string;
    memberId?: string;
};
// NEW TYPES for getGroupQattaExpenses

export type GroupStatusCategoryType = 'OPEN' | 'ARCHIVED' | string;
export type GroupStatusType = 'active' | 'deleted' | string;

export type GetGroupQattaExpensesReqType = {
    groupMemberStatus?: GroupStatusType;
    groupMemberStatusCategory: GroupStatusCategoryType;
    limit: number;
    offset: number;
    withExtraInfo: boolean;
};

export type GroupItemType = {
    groupCreationTimestamp: string;
    groupIconId: string;
    groupMemberStatus: GroupStatusType;
    groupMemberStatusCategory: GroupStatusCategoryType;
    groupName: string;
    groupStatus: GroupStatusType;
    groupStatusCatagory: GroupStatusCategoryType;
    isGroupOwner: boolean;
    leaveStatus: boolean;
    groupsCount: number;
    unsettledReceivedSharesTotalAmount: number;
    unsettledSentSharesTotalAmount: number;
    unpaidQattaExists: boolean;
    groupId: string;
    groupCount?: string;
};

export type GetGroupQattaExpensesResType = {
    groupCreationTimestamp?: string;
    groupsCount: number;
    unsettledReceivedSharesTotalAmount: number;
    unsettledSentSharesTotalAmount: number;
    groups: GroupItemType[];
};

export type SendExpenseReminderReqType = {
    groupId: string;
    expenseId: string;
    shares: string[];
};

export type SendExpenseReminderResType = {};

export type MarkSharesAsSettledReqType = {
    expenseId: string;
    groupId: string;
    shares: string[];
};

export type MarkSharesAsSettledResType = {};

export type RejectReceivedShareReqType = {
    groupId: string;
    shareId: string;
};

export type RejectReceivedShareResType = {};

// ============= CREATE API TYPES =============

export type ValidateGroupMemberMobileReqType = {
    groupId?: string;
    memberMobileNumber: string;
};

export type ValidateGroupMemberMobileResType = {
    memberFirstName: string;
    memberLastName: string;
    memberPartyProfilePicture: string | null;
};

export type ExpenseShareInput = {
    shareAmount: number;
    // For group members (use memberId)
    memberId?: string;
    // For new contacts (use memberMobile and memberNickName)
    memberMobile?: string;
    memberNickName?: string;
};

export type CreateNewExpenseReqType = {
    groupId: string;
    expenseAmount: number;
    expenseIconId?: string;
    expenseName: string;
    expenseTransactionId?: string;
    payToShareAmount: number;
    shares: ExpenseShareInput[];
};

export type CreateNewExpenseResType = {
    expenseId: string;
};

export type GroupMemberInput = {
    mobile: string;
    nickName: string;
};

export type CreateOwnedExpenseGroupReqType = {
    groupIconId: string;
    groupName: string;
    members: GroupMemberInput[];
};

export type CreateOwnedExpenseGroupMember = {
    isGroupOwner: boolean;
    isNameMasked: boolean;
    memberFirstName: string;
    memberId: string;
    memberLastName: string;
    memberMobile: string;
    memberNickName: string;
    memberPartyId: string;
    memberPartyProfilePicture: string;
};

export type CreateOwnedExpenseGroupResType = {
    groupId: string;
    expenseGroupInformation: {
        groupCreationTimestamp: string;
        groupIconId: string;
        groupName: string;
        groupStatus: GroupStatusType;
        groupStatusCatagory: GroupStatusCategoryType;
        isGroupOwner: boolean;
    };
    members: CreateOwnedExpenseGroupMember[];
};

export type AddExpenseGroupMemberReqType = {
    groupId: string;
    members: {
        mobile: string;
        nickName: string;
    }[];
};

export type AddExpenseGroupMemberResType = {
    members: {
        memberCreationStatusCode: string;
        memberId?: string;
        memberMobile?: string;
        memberNickName?: string;
    }[];
};


