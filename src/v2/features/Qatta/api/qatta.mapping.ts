import { APIResponseStructureType, APIResponseType } from 'urpay/utils/types';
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
} from '../types';

class QattaMapping {
    validate: (res: APIResponseStructureType['header']) => any;

    constructor(validateFun: any) {
        this.validate = validateFun;
    }

    getSentExpensesReq(req: GetSentExpensesReqType): any {
        return {
            expenseStatus: req.expenseStatus,
            limit: req.limit,
            offset: req.offset,
            withExtraInfo: req.withExtraInfo,
        };
    }

    getSentExpensesRes(
        res: any
    ): { body: GetSentExpensesResType | null } & APIResponseType {
        const validate = this.validate(res.header);
        if (validate !== null) {
            return {
                withError: true,
                errorCode: validate,
                body: null,
            };
        }

        return {
            withError: false,
            body: res.body,
        };
    }

    getReceivedExpensesReq(req: GetReceivedExpensesReqType): any {
        return {
            shareStatusCategory: req.shareStatusCategory,
            limit: req.limit,
            offset: req.offset,
            withExtraInfo: req.withExtraInfo,
        };
    }

    getReceivedExpensesRes(
        res: any
    ): { body: GetReceivedExpensesResType | null } & APIResponseType {
        const validate = this.validate(res.header);
        if (validate !== null) {
            return {
                withError: true,
                errorCode: validate,
                body: null,
            };
        }

        return {
            withError: false,
            body: res.body,
        };
    }



    getGroupQattaExpensesReq(req: GetGroupQattaExpensesReqType): any {
        return {
            groupMemberStatus: req.groupMemberStatus,
            groupMemberStatusCategory: req.groupMemberStatusCategory,
            limit: req.limit,
            offset: req.offset,
            withExtraInfo: req.withExtraInfo,
        };
    }

    getGroupQattaExpensesRes(
        res: any
    ): { body: GetGroupQattaExpensesResType | null } & APIResponseType {
        const validate = this.validate(res.header);
        if (validate !== null) {
            return {
                withError: true,
                errorCode: validate,
                body: null,
            };
        }
        return {
            withError: false,
            body: res.body,
        };
    }

    getUserExpenseGroupsWithBalanceReq(
        req: GetUserExpenseGroupsWithBalanceReqType
    ): any {
        return {
            offset: req.offset,
            limit: req.limit,
            outputType: req.outputType,
            groupStatus: req.groupStatus?.join(','),
        };
    }

    getUserExpenseGroupsWithBalanceRes(
        res: any
    ): { body: GetUserExpenseGroupsWithBalanceResType | null } & APIResponseType {
        const validate = this.validate(res.header);
        if (validate !== null) {
            return {
                withError: true,
                errorCode: validate,
                body: null,
            };
        }
        return {
            withError: false,
            body: res.body,
        };
    }

    // Details API Mappings
    getSentExpenseSharesReq(req: GetSentExpenseSharesReqType): any {
        return {
            showExpenseSummary: req.showExpenseSummary ?? false,
        };
    }

    getSentExpenseSharesRes(
        res: any
    ): { body: GetSentExpenseSharesResType | null } & APIResponseType {
        const validate = this.validate(res.header);
        if (validate !== null) {
            return {
                withError: true,
                errorCode: validate,
                body: null,
            };
        }

        const body = res.body;

        // Calculate canSendReminder like old implementation
        const validParticipants = body?.sentExpenseShares
            ?.filter(
                (share: any) =>
                    share.shareStatusCategory === 'UNSETTLED' &&
                    !this.isSameDay(share.lastReminderTimestamp) &&
                    (share.memberPartyId || share.memberMobile)
            )
            .map((share: any) => share.shareId);

        body.canSendReminder =
            validParticipants?.length > 0 &&
            (!body?.sentExpense?.lastReminderTimestamp
                ? true
                : !this.isSameDay(body.sentExpense.lastReminderTimestamp));

        return {
            withError: false,
            body: body,
        };
    }

    // Helper to check if date is same day as today
    private isSameDay(timestamp: string | undefined): boolean {
        if (!timestamp) return false;
        const date = new Date(timestamp);
        const today = new Date();
        return (
            date.getFullYear() === today.getFullYear() &&
            date.getMonth() === today.getMonth() &&
            date.getDate() === today.getDate()
        );
    }

    getReceivedExpenseSharesReq(_req: GetReceivedExpenseSharesReqType): any {
        return {};
    }

    getReceivedExpenseSharesRes(
        res: any
    ): { body: GetReceivedExpenseSharesResType | null } & APIResponseType {
        const validate = this.validate(res.header);
        if (validate !== null) {
            return {
                withError: true,
                errorCode: validate,
                body: null,
            };
        }
        return {
            withError: false,
            body: res.body,
        };
    }

    sendExpenseReminderReq(req: SendExpenseReminderReqType): any {
        return {
            shares: req.shares,
        };
    }

    sendExpenseReminderRes(
        res: any
    ): { body: SendExpenseReminderResType | null } & APIResponseType {
        const validate = this.validate(res.header);
        if (validate !== null) {
            return {
                withError: true,
                errorCode: validate,
                body: null,
            };
        }
        return {
            withError: false,
            body: res.body,
        };
    }

    markSharesAsSettledReq(req: MarkSharesAsSettledReqType): any {
        return {
            shares: req.shares,
        };
    }

    markSharesAsSettledRes(
        res: any
    ): { body: MarkSharesAsSettledResType | null } & APIResponseType {
        const validate = this.validate(res.header);
        if (validate !== null) {
            return {
                withError: true,
                errorCode: validate,
                body: null,
            };
        }
        return {
            withError: false,
            body: res.body,
        };
    }

    rejectReceivedShareReq(req: RejectReceivedShareReqType): any {
        return {
            Action: 'Reject',
        };
    }

    rejectReceivedShareRes(
        res: any
    ): { body: RejectReceivedShareResType | null } & APIResponseType {
        const validate = this.validate(res.header);
        if (validate !== null) {
            return {
                withError: true,
                errorCode: validate,
                body: null,
            };
        }
        return {
            withError: false,
            body: res.body,
        };
    }
}

export default QattaMapping;
