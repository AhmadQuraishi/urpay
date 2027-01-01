import {
    APIHeaderType,
    APIResponseType,
    CallAPITypes,
    ReactQueryOptionsTypes,
} from 'urpay/types';
import { APIConstantsInterface } from 'src/api/_constants.types';
import { APIResponseStructureType } from 'urpay/utils/types';
import QattaMapping from './qatta.mapping';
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
import { INDIVIDUAL_GROUP_ID } from '../utils/constants';

interface QattaInterface {
    getSentExpenses(
        req: GetSentExpensesReqType
    ): Promise<{ body: GetSentExpensesResType | null } & APIResponseType>;
    getReceivedShare(
        req: GetReceivedExpensesReqType
    ): Promise<{ body: GetReceivedExpensesResType | null } & APIResponseType>;
    getUserExpenseGroupsWithBalance(
        req: GetUserExpenseGroupsWithBalanceReqType
    ): Promise<{
        body: GetUserExpenseGroupsWithBalanceResType | null;
    } & APIResponseType>;
    getGroupQattaExpenses(
        req: GetGroupQattaExpensesReqType
    ): Promise<{
        body: GetGroupQattaExpensesResType | null;
    } & APIResponseType>;
    rejectReceivedShare(
        req: RejectReceivedShareReqType
    ): Promise<{ body: RejectReceivedShareResType | null } & APIResponseType>;
}

class QattaAPI extends QattaMapping implements QattaInterface {
    CallAPI: CallAPITypes;
    CONSTANTS: APIConstantsInterface;

    constructor(
        validationFunction: (res: APIResponseStructureType) => any,
        callAPI: CallAPITypes,
        Constants: APIConstantsInterface
    ) {
        super(validationFunction);
        this.CallAPI = callAPI;
        this.CONSTANTS = Constants;
    }

    async getSentExpenses(
        req: GetSentExpensesReqType
    ): Promise<{ body: GetSentExpensesResType | null } & APIResponseType> {
        const FUNCTION_URL = `v1/expense-groups/${req.groupId}/expenses/sent`;
        const requestData = this.getSentExpensesReq(req);
        const msgRqHdr: APIHeaderType = {} as APIHeaderType;

        try {
            const response = await this.CallAPI(
                'get',
                {
                    url: FUNCTION_URL,
                    type: this.CONSTANTS?.API_URL_TYPES?.SPLITWISE || 'Splitwise',
                },
                {},
                msgRqHdr,
                requestData,
                {},
                req?.invalidateCache,
                {} as ReactQueryOptionsTypes
            );

            return this.getSentExpensesRes(response);
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async getReceivedShare(
        req: GetReceivedExpensesReqType
    ): Promise<{ body: GetReceivedExpensesResType | null } & APIResponseType> {
        const FUNCTION_URL = `v1/expense-groups/${req.groupId}/shares/received`;
        const requestData = this.getReceivedExpensesReq(req);
        const msgRqHdr: APIHeaderType = {} as APIHeaderType;

        try {
            const response = await this.CallAPI(
                'get',
                {
                    url: FUNCTION_URL,
                    type: this.CONSTANTS?.API_URL_TYPES?.SPLITWISE || 'Splitwise',
                },
                {},
                msgRqHdr,
                requestData,
                {},
                req?.invalidateCache,
                {} as ReactQueryOptionsTypes
            );

            return this.getReceivedExpensesRes(response);
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async getGroupQattaExpenses(
        req: GetGroupQattaExpensesReqType
    ): Promise<{
        body: GetGroupQattaExpensesResType | null;
    } & APIResponseType> {
        const FUNCTION_URL = 'v1/expense-groups/my-groups';
        const requestData = this.getGroupQattaExpensesReq(req);
        const msgRqHdr: APIHeaderType = {} as APIHeaderType;

        try {
            const response = await this.CallAPI(
                'get',
                {
                    url: FUNCTION_URL,
                    type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
                },
                {},
                msgRqHdr,
                requestData
            );
            return this.getGroupQattaExpensesRes(response);
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async getUserExpenseGroupsWithBalance(
        req: GetUserExpenseGroupsWithBalanceReqType
    ): Promise<{
        body: GetUserExpenseGroupsWithBalanceResType | null;
    } & APIResponseType> {
        const FUNCTION_URL = 'v1/splitexpenses/groups/members';
        const requestData = this.getUserExpenseGroupsWithBalanceReq(req);


        const msgRqHdr: APIHeaderType = {} as APIHeaderType;

        try {
            const response = await this.CallAPI(
                'get',
                {
                    url: FUNCTION_URL,
                    type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
                },
                {},
                msgRqHdr,
                requestData,
                {},
                false,
                {} as ReactQueryOptionsTypes
            );
            return this.getUserExpenseGroupsWithBalanceRes(response);
        } catch (e) {
            return Promise.reject(e);
        }
    }

    // Details API Methods
    async getSentExpenseShares(
        req: GetSentExpenseSharesReqType
    ): Promise<{ body: GetSentExpenseSharesResType | null } & APIResponseType> {
        const groupId = req.groupId || INDIVIDUAL_GROUP_ID;
        const FUNCTION_URL = `v1/expense-groups/${groupId}/expenses/sent/${req.expenseId}/shares`;
        const requestData = this.getSentExpenseSharesReq(req);
        const msgRqHdr: APIHeaderType = {} as APIHeaderType;

        try {
            const response = await this.CallAPI(
                'get',
                {
                    url: FUNCTION_URL,
                    type: this.CONSTANTS?.API_URL_TYPES?.SPLITWISE || 'Splitwise',
                },
                {},
                msgRqHdr,
                requestData,
                {},
                req?.invalidateCache,
                {} as ReactQueryOptionsTypes
            );
            return this.getSentExpenseSharesRes(response);
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async getReceivedExpenseShares(
        req: GetReceivedExpenseSharesReqType
    ): Promise<{ body: GetReceivedExpenseSharesResType | null } & APIResponseType> {
        const groupId = req.groupId || INDIVIDUAL_GROUP_ID;
        const FUNCTION_URL = `v1/expense-groups/${groupId}/expenses/received/${req.expenseId}/shares`;
        const requestData = this.getReceivedExpenseSharesReq(req);
        const msgRqHdr: APIHeaderType = {} as APIHeaderType;

        try {
            const response = await this.CallAPI(
                'get',
                {
                    url: FUNCTION_URL,
                    type: this.CONSTANTS?.API_URL_TYPES?.SPLITWISE || 'Splitwise',
                },
                {},
                msgRqHdr,
                requestData,
                {},
                req?.invalidateCache,
                {} as ReactQueryOptionsTypes
            );
            return this.getReceivedExpenseSharesRes(response);
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async sendExpenseReminder(
        req: SendExpenseReminderReqType
    ): Promise<{ body: SendExpenseReminderResType | null } & APIResponseType> {
        const FUNCTION_URL = `v1/expense-groups/${req.groupId}/expenses/sent/${req.expenseId}/send-reminder`;
        const requestData = this.sendExpenseReminderReq(req);
        const msgRqHdr: APIHeaderType = {} as APIHeaderType;

        try {
            const response = await this.CallAPI(
                'post',
                {
                    url: FUNCTION_URL,
                    type: this.CONSTANTS?.API_URL_TYPES?.SPLITWISE || 'Splitwise',
                },
                requestData,
                msgRqHdr,
                {},
                {},
                false,
                {} as ReactQueryOptionsTypes
            );
            return this.sendExpenseReminderRes(response);
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async markSharesAsSettled(
        req: MarkSharesAsSettledReqType
    ): Promise<{ body: MarkSharesAsSettledResType | null } & APIResponseType> {
        const FUNCTION_URL = `v1/expense-groups/${req.groupId}/expenses/sent/${req.expenseId}/shares/mark-as-settled`;
        const requestData = this.markSharesAsSettledReq(req);
        const msgRqHdr: APIHeaderType = {} as APIHeaderType;

        try {
            const response = await this.CallAPI(
                'put',
                {
                    url: FUNCTION_URL,
                    type: this.CONSTANTS?.API_URL_TYPES?.SPLITWISE || 'Splitwise',
                },
                requestData,
                msgRqHdr,
                {},
                {},
                false,
                {} as ReactQueryOptionsTypes
            );
            return this.markSharesAsSettledRes(response);
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async rejectReceivedShare(
        req: RejectReceivedShareReqType
    ): Promise<{ body: RejectReceivedShareResType | null } & APIResponseType> {
        const FUNCTION_URL = `v1/expense-groups/${req.groupId}/shares/received/${req.shareId}/reject`;
        const requestData = this.rejectReceivedShareReq(req);
        const msgRqHdr: APIHeaderType = {} as APIHeaderType;

        try {
            const response = await this.CallAPI(
                'put',
                {
                    url: FUNCTION_URL,
                    type: this.CONSTANTS?.API_URL_TYPES?.SPLITWISE || 'Splitwise',
                },
                requestData,
                msgRqHdr,
                {},
                {},
                false,
                {} as ReactQueryOptionsTypes
            );
            return this.rejectReceivedShareRes(response);
        } catch (e) {
            return Promise.reject(e);
        }
    }
}

export default QattaAPI;
