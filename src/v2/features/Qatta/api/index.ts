import API from 'src/api';
import {
    GetSentExpensesReqType,
    GetSentExpensesResType,
    GetReceivedExpensesReqType,
    GetReceivedExpensesResType,
    GetUserExpenseGroupsWithBalanceReqType,
    GetUserExpenseGroupsWithBalanceResType,
    GetGroupQattaExpensesReqType,
    GetGroupQattaExpensesResType,
    GetSentExpenseSharesReqType,
    GetSentExpenseSharesResType,
    GetReceivedExpenseSharesReqType,
    GetReceivedExpenseSharesResType,
    SendExpenseReminderReqType,
    SendExpenseReminderResType,
    MarkSharesAsSettledReqType,
    MarkSharesAsSettledResType,
    RejectReceivedShareReqType,
    RejectReceivedShareResType,
    ValidateGroupMemberMobileReqType,
    ValidateGroupMemberMobileResType,
    CreateNewExpenseReqType,
    CreateNewExpenseResType,
    CreateOwnedExpenseGroupReqType,
    CreateOwnedExpenseGroupResType,
    AddExpenseGroupMemberReqType,
    AddExpenseGroupMemberResType,
} from '../types';
import { APIResponseType } from 'urpay/types';

/**
 * Get Sent Expenses (Qatta to Receive)
 */
export const getSentExpenses = async (
    req: GetSentExpensesReqType
): Promise<{ body: GetSentExpensesResType | null } & APIResponseType> => {
    return await API.API_Calls.QattaV2.getSentExpenses(req);
};

/**
 * Get Received Shares (Qatta to Pay)
 */
export const getReceivedShare = async (
    req: GetReceivedExpensesReqType
): Promise<{ body: GetReceivedExpensesResType | null } & APIResponseType> => {
    return await API.API_Calls.QattaV2.getReceivedShare(req);
};

/**
 * Get User Expense Groups with Balance
 */
export const getUserExpenseGroupsWithBalance = async (
    req: GetUserExpenseGroupsWithBalanceReqType
): Promise<
    { body: GetUserExpenseGroupsWithBalanceResType | null } & APIResponseType
> => {
    return await API.API_Calls.QattaV2.getUserExpenseGroupsWithBalance(req);
};

/**
 * Get Group Qatta Expenses (New Endpoint)
 */
export const getGroupQattaExpenses = async (
    req: GetGroupQattaExpensesReqType
): Promise<{ body: GetGroupQattaExpensesResType | null } & APIResponseType> => {
    return await API.API_Calls.QattaV2.getGroupQattaExpenses(req);
};

/**
 * Get Sent Expense Shares (Details for sent Qatta)
 */
export const getSentExpenseShares = async (
    req: GetSentExpenseSharesReqType
): Promise<{ body: GetSentExpenseSharesResType | null } & APIResponseType> => {
    return await API.API_Calls.QattaV2.getSentExpenseShares(req);
};

/**
 * Get Received Expense Shares (Details for received Qatta)
 */
export const getReceivedExpenseShares = async (
    req: GetReceivedExpenseSharesReqType
): Promise<{ body: GetReceivedExpenseSharesResType | null } & APIResponseType> => {
    return await API.API_Calls.QattaV2.getReceivedExpenseShares(req);
};

/**
 * Send Expense Reminder
 */
export const sendExpenseReminder = async (
    req: SendExpenseReminderReqType
): Promise<{ body: SendExpenseReminderResType | null } & APIResponseType> => {
    return await API.API_Calls.QattaV2.sendExpenseReminder(req);
};

/**
 * Mark Shares as Settled (Paid)
 */
export const markSharesAsSettled = async (
    req: MarkSharesAsSettledReqType
): Promise<{ body: MarkSharesAsSettledResType | null } & APIResponseType> => {
    return await API.API_Calls.QattaV2.markSharesAsSettled(req);
};

/**
 * Reject Received Share
 */
export const rejectReceivedShare = async (
    req: RejectReceivedShareReqType
): Promise<{ body: RejectReceivedShareResType | null } & APIResponseType> => {
    return await API.API_Calls.QattaV2.rejectReceivedShare(req);
};

// ============= CREATE APIs =============

/**
 * Validate Group Member Mobile
 * Checks if a mobile number is valid for adding to a Qatta
 */
export const validateGroupMemberMobile = async (
    req: ValidateGroupMemberMobileReqType
): Promise<{ body: ValidateGroupMemberMobileResType | null } & APIResponseType> => {
    return await API.API_Calls.Splitwise.validateGroupMemberMobile(req) as any;
};

/**
 * Create New Expense (Single Qatta)
 */
export const createNewExpense = async (
    req: CreateNewExpenseReqType
): Promise<{ body: CreateNewExpenseResType | null } & APIResponseType> => {
    return await API.API_Calls.Splitwise.createNewExpenseWithinExpenseGroup(req) as any;
};

/**
 * Create Owned Expense Group (Group Qatta)
 */
export const createOwnedExpenseGroup = async (
    req: CreateOwnedExpenseGroupReqType
): Promise<{ body: CreateOwnedExpenseGroupResType | null } & APIResponseType> => {
    return await API.API_Calls.Splitwise.createOwnedExpenseGroup(req) as any;
};

/**
 * Add members to an existing expense group
 */
export const addExpenseGroupMember = async (
    groupId: string,
    req: { members: { mobile: string; nickName: string }[] }
): Promise<{ body: AddExpenseGroupMemberResType | null } & APIResponseType> => {
    return await API.API_Calls.Splitwise.addExpenseGroupMember({
        groupId,
        request: {
            members: req.members,
        },
    } as any);
};

/**
 * Get Expense Group Members List
 * Fetches all members of a group
 */
export const getExpenseGroupMembersList = async (
    req: { groupId: string; withGroupInfo?: boolean }
): Promise<{ body: any } & any> => {
    return await API.API_Calls.Splitwise.getExpenseGroupMembersList(req) as any;
};

/**
 * Update Expense Group
 */
export const updateExpensesGroup = async (
    req: { groupId: string; groupName: string; groupIconId: string }
): Promise<{ body: any } & any> => {
    return await API.API_Calls.Splitwise.updateExpensesGroup(req as any) as any;
};

/**
 * Remove Expense Group Member
 */
export const removedExpensesGroupMember = async (
    req: { groupId: string; memberId: string; request: { Action: string } }
): Promise<{ body: any } & any> => {
    return await API.API_Calls.Splitwise.removedExpensesGroupMember(req as any) as any;
};

/**
 * Close Expense Group
 */
export const closeExpenseGroup = async (
    req: { groupId: string }
): Promise<{ body: any } & any> => {
    return await API.API_Calls.Splitwise.closeExpenseGroup(req as any) as any;
};

/**
 * Validate Close Expense Group
 */
export const validateCloseExpenseGroup = async (
    req: { groupId: string }
): Promise<{ body: any } & any> => {
    return await API.API_Calls.Splitwise.validateCloseExpenseGroup(req as any) as any;
};

/**
 * Leave Group As Member
 */
export const leaveGroupAsMember = async (
    req: { groupId: string }
): Promise<{ body: any } & any> => {
    return await API.API_Calls.Splitwise.leaveGroupAsMember(req as any) as any;
};

const QattaAPI = {
    getSentExpenses,
    getReceivedShare,
    getUserExpenseGroupsWithBalance,
    getGroupQattaExpenses,
    getSentExpenseShares,
    getReceivedExpenseShares,
    sendExpenseReminder,
    markSharesAsSettled,
    rejectReceivedShare,
    // Create APIs
    validateGroupMemberMobile,
    createNewExpense,
    createOwnedExpenseGroup,
    addExpenseGroupMember,
    getExpenseGroupMembersList,
    updateExpensesGroup,
    removedExpensesGroupMember,
    closeExpenseGroup,
    validateCloseExpenseGroup,
    leaveGroupAsMember,
};

export default QattaAPI;


