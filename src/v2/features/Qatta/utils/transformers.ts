/**
 * Shared transformers for Qatta data items
 * Converts API response objects into display-ready format
 */

import { formatDateLocalized } from 'src/util/dateUtil';
import { ReceivedExpense, SentExpense, GroupItemType } from '../types';

/**
 * Build the CellView status label prop from a status string.
 * Returns undefined when there is no status so the badge is not rendered.
 */
export const getStatusLabel = (status?: string) =>
    status ? { key: status } : undefined;

/**
 * Display format for Qatta list items (shared by dashboard and groupDetails)
 */
export type QattaListItem = {
    id: string;
    expenseId: string;
    shareId?: string;
    title: string;
    subtitle: string;
    amount: number;
    shareAmount?: number;
    type: 'single';
    isReceived: boolean;
    expenseIconId?: string;
    // Payment required fields (for received items)
    payToPartyId?: string;
    payToMobile?: string;
    payToWalletNumber?: string;
    shareStatus?: string;
    // Status display
    status: string;
    statusColor: string;
    // Original item reference
    originalItem: any;
};

/**
 * Status details getter type (from useQattaStatus hook)
 */
type GetStatusDetailsFn = (status: string | undefined) => {
    status: string;
    statusColor: string;
};

/**
 * Transform received expense (Qatta to pay) into display format
 */
export const transformReceivedExpense = (
    item: ReceivedExpense,
    getStatusDetails: GetStatusDetailsFn
): QattaListItem => {
    const statusDetails = getStatusDetails(item.shareStatusCategory);

    return {
        id: item.shareId || item.expenseId,
        expenseId: item.expenseId,
        shareId: item.shareId,
        title: item.expenseName,
        subtitle: item.payToFirstName + ' ' + item.payToLastName + ' ' + formatDateLocalized(item.expenseCreationTimestamp, false, true),
        amount: item.shareAmount,
        shareAmount: item.shareAmount,
        type: 'single',
        isReceived: true,
        expenseIconId: item.expenseIconId,
        // Payment required fields
        payToPartyId: item.payToPartyId,
        payToMobile: item.payToMobile,
        payToWalletNumber: item.payToWalletNumber,
        shareStatus: item.shareStatus,
        // Status
        status: statusDetails.status,
        statusColor: statusDetails.statusColor,
        // Original
        originalItem: item,
    };
};

/**
 * Transform sent expense (Qatta to receive) into display format
 */
export const transformSentExpense = (
    item: SentExpense,
    getStatusDetails: GetStatusDetailsFn
): QattaListItem => {
    const statusDetails = getStatusDetails(item.expenseStatus);
    console.log('item is ------',item)
    return {
        id: item.expenseId,
        expenseId: item.expenseId,
        title: item.expenseName,
        subtitle:  formatDateLocalized(item.expenseCreationTimestamp, false, true),
        amount: item.expenseAmount,
        type: 'single',
        isReceived: false,
        expenseIconId: item.expenseIconId,
        // Status
        status: statusDetails.status,
        statusColor: statusDetails.statusColor,
        // Original
        originalItem: item,
    };
};

/**
 * Display format for group items
 */
export type GroupListItem = {
    id: string;
    title: string;
    subtitle: string;
    expenseIconId: string;
    isGroupOwner: boolean;
    unpaidQattaExists: boolean;
    status: string;
    statusColor: string;
    statusCode: string;
    originalItem: GroupItemType;
};

/**
 * Transform group qatta into display format
 */
export const transformGroupItem = (
    group: GroupItemType,
    getStatusDetails: GetStatusDetailsFn,
    isOwnerLabel: string,
    isMemberLabel: string
): GroupListItem => {
    const hasUnpaid = group.unpaidQattaExists;
    // For closed groups, use the actual status from groupMemberStatusCategory
    // For active groups, determine status based on unpaidQattaExists
    const statusCode = group.groupMemberStatusCategory === 'CLOSED'
        ? 'CLOSED'
        : (hasUnpaid ? 'UNSETTLED' : 'SETTLED');
    const statusDetails = getStatusDetails(statusCode);
    // Groups must not display the SETTLED (Paid) label
    const { status, statusColor } = statusCode === 'SETTLED'
        ? { status: '', statusColor: '' }
        : statusDetails;

    return {
        id: group.groupId,
        title: group.groupName,
        subtitle: group.isGroupOwner ? isOwnerLabel : isMemberLabel,
        expenseIconId: group.groupIconId || 'people',
        isGroupOwner: group.isGroupOwner,
        unpaidQattaExists: hasUnpaid,
        status,
        statusColor,
        statusCode: statusCode,
        originalItem: group,
    };
};

/**
 * Transform group member (from API) to contact selection format
 */
export const transformGroupMemberToContact = (member: any) => {
    if (!member.memberMobile) return null;

    const hasContact = !!(member.memberPartyId || member.memberMobile);
    console.log('member is -----',member)
    let profilePic = member.memberPartyProfilePicture;
    if (
        !profilePic ||
        typeof profilePic !== 'string' ||
        profilePic.trim().length < 5 ||
        profilePic.toLowerCase().includes('undefined') ||
        profilePic.toLowerCase().includes('null')
    ) {
        profilePic = null;
    }

    return {
        mobile: member.memberMobile,
        fullName: member.memberNickName || member.memberFirstName,
        firstName: member.memberFirstName,
        lastName: member.memberLastName,
        img: profilePic,
        memberId: member.memberId,
        isGroupOwner: member.isGroupOwner,
        isDisabled: !hasContact,
        isSelected: hasContact,
        isURPay: !!(member.memberPartyId || member.memberFirstName),
    };
};

import i18n from 'src/i18next/i18n';

/**
 * Get display name with (Me) suffix if applicable
 */
export const getMemberDisplayName = (
    name: string,
    isMe: boolean,
    number?: string
): string => {
    const baseName = name || number || i18n.t('expenses.unknown');
    return `${baseName}${isMe ? ` (${i18n.t('expenses.me')})` : ''}`;
};

