//@flow
import type {APIHeaderType, APIResponseType} from 'src/util/types';
import _ from 'lodash';
import SplitwiseMapping from './splitwise.mapping';
import type {
  CreateExpenseGroupReqType,
  CreateExpenseSharesReqType,
  GetUserGroupExpenseSharesListReqType,
  SettleExpenseShareReqType,
  GetExpenseGroupMembersReqType,
  GetUserExpenseGroupBalanceDetailsReqType,
  GetAllGroupsWithBalanceReqType,
  SendExpenseReminderReqType,
  ExecuteMoneyTransfarReqType,
  ExecuteMoneyTransferNetSettlementReqType,
  ExecuteMoneyTransferNetSettlementResType,
  EditExpenseSharesResType,
  EditExpenseSharesReqType,
  CheckTransactionSplitShareReqType,
  CheckTransactionSplitShareResType,
  ProcessExpenseSettlementRequestReqType,
  WalletToWalletStatusInquiryReqType,
  WalletToWalletStatusInquiryResType,
  ValidateGroupMemberMobileReqType,
  ValidateGroupMemberMobileResType,
  CreateNewExpenseWithinExpenseGroupReqType,
  getSentExpenseSharesResType,
  GetReceivedExpensesReqType,
  GetSentExpensesReqType,
  GetPayExpenseReqType,
  GetExpenseGroupMembersList,
  GetGroupQattaExpensesReqType,
  UpdateExpenseGroupReqType,
  RemovedExpenseGroupMemberReqType,
  WalletToWalletBulkValidationReqType,
  BulkSettlementsStatusReqType,
  AddMemberToExpenseGroupReqType,
  CloseGroupMemberExpenseReqType,
  markSharesAsSettledReqType,
  rejectReceivedShareReqType,
} from './splitwise.types';
import type {APIConstantsInterface} from '../../../api/_constants.types';
import {CallAPITypes} from 'urpay/types';

class Splitwise extends SplitwiseMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async createExpenseGroup(req: CreateExpenseGroupReqType): any {
    const FUNCTION_URL = 'v1/splitexpenses/groups';
    const requestData = this.createExpenseGroupReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.createExpenseGroupRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async addMemberToExpenseGroup(req: AddMemberToExpenseGroupReqType): any {
    const FUNCTION_URL = `v1/splitexpenses/groups/${req.groupId}/members`;
    const requestData = this.addMemberToExpenseGroupReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.addMemberToExpenseGroupRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createExpenseShares(req: CreateExpenseSharesReqType): any {
    const FUNCTION_URL = `v1/splitexpenses/groups/${req.groupId}/expenses/shares`;
    const requestData = this.createExpenseSharesReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.createExpenseSharesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getExpenseGroupMembers(req: GetExpenseGroupMembersReqType): any {
    const FUNCTION_URL = `v1/splitexpenses/groups/${req.groupId}/members`;
    const requestData = this.getExpenseGroupMembersReq(req);
    const msgRqHdr: APIHeaderType = {};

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
      return Promise.resolve(this.getExpenseGroupMembersRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getUserExpenseGroupsWithBalance(
    req: GetExpenseGroupMembersReqType
  ): any {
    const FUNCTION_URL = 'v1/splitexpenses/groups/members';
    const requestData = this.getUserExpenseGroupsWithBalanceReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getUserExpenseGroupsWithBalanceRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getUserExpenseGroupBalanceDetails(
    req: GetUserExpenseGroupBalanceDetailsReqType
  ): any {
    const FUNCTION_URL = `v1/splitexpenses/groups/${req.groupId}/balance-details`;
    const requestData = this.getUserExpenseGroupBalanceDetailsReq(req);
    const msgRqHdr: APIHeaderType = {};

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
      return Promise.resolve(
        this.getUserExpenseGroupBalanceDetailsRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getUserGroupExpenseSharesList(
    req: GetUserGroupExpenseSharesListReqType
  ): any {
    const FUNCTION_URL = `v1/splitexpenses/groups/${req.groupId}/expenses/shares`;
    const requestData = this.getUserGroupExpenseSharesListReq(req);
    const msgRqHdr: APIHeaderType = {};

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
      return Promise.resolve(this.getUserGroupExpenseSharesListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async settleExpenseShare(req: SettleExpenseShareReqType): any {
    const FUNCTION_URL = `v1/splitexpenses/groups/${req.groupId}/expenses/${req.expenseId}/shares/${req.shareId}/settle`;
    const requestData = this.settleExpenseShareReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.settleExpenseShareRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getAllGroupsWithBalance(req: GetAllGroupsWithBalanceReqType): any {
    const FUNCTION_URL = 'v1/splitexpenses/groups/members';
    const requestData = this.getAllGroupsWithBalanceReq(req);
    const msgRqHdr: APIHeaderType = {};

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
      return Promise.resolve(this.getAllGroupsWithBalanceRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async sendExpenseReminder(req: SendExpenseReminderReqType): any {
    const FUNCTION_URL = `v1/expense-groups/${req.groupId}/expenses/sent/${req.expenseId}/send-reminder`;
    const requestData = this.sendExpenseReminderReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.sendExpenseReminderRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeMoneyTransfar(req: ExecuteMoneyTransfarReqType): any {
    const FUNCTION_URL = 'v1/splitexpenses/expense-shares/execute';
    const requestData = this.executeMoneyTransfarReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.executeMoneyTransfarRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeMoneyTransferNetSettlement(
    req: ExecuteMoneyTransferNetSettlementReqType
  ): ExecuteMoneyTransferNetSettlementResType {
    const FUNCTION_URL =
      'v2/splitexpenses/expense-shares/net-settlement/execute';
    const requestData = this.executeMoneyTransferNetSettlementReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(
        this.executeMoneyTransferNetSettlementRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async editExpenseShares(
    req: EditExpenseSharesReqType
  ): EditExpenseSharesResType & APIResponseType {
    const FUNCTION_URL = `v1/splitexpenses/groups/${req.groupId}/expenses/shares`;
    const requestData = this.editExpenseSharesReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.editExpenseSharesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async checkTransactionSplitShare(
    req: CheckTransactionSplitShareReqType
  ): CheckTransactionSplitShareResType {
    const FUNCTION_URL =
      'v1/splitexpenses/groups/expenses/shares/transactions/check';
    const requestData = this.checkTransactionSplitShareReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.checkTransactionSplitShareRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getGroupMembersList(req: any): any {
    const FUNCTION_URL = `v1/splitexpenses/groups/${req.groupId}/members/list`;
    const requestData = this.getGroupMembersListReq(req);
    const msgRqHdr: APIHeaderType = {};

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
      return Promise.resolve(this.getGroupMembersListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async leaveGroup(req: LeaveGroupReqType): any {
    const FUNCTION_URL = `v1/splitexpenses/groups/${req.groupId}/leave`;
    const requestData = this.leaveGroupReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.leaveGroupRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async showLeaveOptionForCreator(req: ShowLeaveOptionForCreatorReqType): any {
    const FUNCTION_URL = `v1/splitexpenses/groups/${req.groupId}`;
    const requestData = this.showLeaveOptionForCreatorReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.showLeaveOptionForCreatorRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async processExpenseSettlementRequest(
    req: ProcessExpenseSettlementRequestReqType
  ): any {
    const FUNCTION_URL = `v1/splitexpenses/groups/${req.groupId}/settle/request`;
    const requestData = this.processExpenseSettlementRequestReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.processExpenseSettlementRequestRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async walletToWalletStatusInquiry(
    req: WalletToWalletStatusInquiryReqType
  ): WalletToWalletStatusInquiryResType {
    const FUNCTION_URL =
      'v1/splitexpenses/groups/CheckMoneyTransferProcessStatus';
    const requestData = this.walletToWalletStatusInquiryReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.walletToWalletStatusInquiryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getSentExpenseShares(req: getSentExpenseSharesReqType): any {
    const FUNCTION_URL = `v1/expense-groups/${req?.groupId}/expenses/sent/${req.expenseId}/shares`;
    const requestData = this.getSentExpenseSharesReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        req?.invalidateCache
      );
      return Promise.resolve(this.getSentExpenseSharesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  // Get Sent Group Expenses Api

  async getSentExpenses(req: GetSentExpensesReqType): any {
    const FUNCTION_URL = `v1/expense-groups/${req.groupId}/expenses/sent`;
    const requestData = this.getSentExpensesReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        req?.invalidateCache
      );
      return Promise.resolve(this.getSentExpensesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getReceivedExpenseShares(req: GetReceivedExpenseSharesReqType): any {
    const FUNCTION_URL = `v1/expense-groups/${req.groupId}/expenses/received/${req.expenseId}/shares`;
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        {},
        msgRqHdr,
        {},
        {},
        req?.invalidateCache
      );
      return Promise.resolve(this.getReceivedExpenseSharesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  // Get Recieved Share Expenses Api
  async getReceivedShare(req: GetReceivedExpensesReqType): any {
    const FUNCTION_URL = `v1/expense-groups/${req.groupId}/shares/received`;
    const requestData = this.getReceivedExpensesReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        req?.invalidateCache
      );
      return Promise.resolve(this.getReceivedExpensesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateGroupMemberMobile(
    req: ValidateGroupMemberMobileReqType
  ): Promise<ValidateGroupMemberMobileResType | APIResponseType> {
    const FUNCTION_URL = `v1/expense-groups/members/mobiles/${req.memberMobileNumber}/validate`;
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        {
          groupId: req?.groupId,
          Action: 'ValidateMemberMobileNumber',
        },
        msgRqHdr
      );
      return Promise.resolve(this.validateGroupMemberMobileRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createNewExpenseWithinExpenseGroup(
    req: CreateNewExpenseWithinExpenseGroupReqType
  ): Promise<getSentExpenseSharesResType | APIResponseType> {
    const FUNCTION_URL = `v1/expense-groups/${req.groupId}/expense`;
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        _.omit(req, 'groupId'),
        msgRqHdr
      );
      return Promise.resolve(
        this.createNewExpenseWithinExpenseGroupRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getPayExpense(req: GetPayExpenseReqType): any {
    const FUNCTION_URL = `v1/expense-groups/${req.groupId}/members/shares/bulk-settlement`;
    const requestData = this.getPayExpensesReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.getPayExpensesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getGroupQattaExpenses(req: GetGroupQattaExpensesReqType): any {
    const FUNCTION_URL = `v1/expense-groups/my-groups`;
    const requestData = this.getGroupQattaExpensesReq(req);
    const msgRqHdr: APIHeaderType = {};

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
      return Promise.resolve(this.getGroupQattaExpensesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  // Update expense group

  async updateExpensesGroup(req: UpdateExpenseGroupReqType): any {
    const FUNCTION_URL = `v1/expense-groups/owned-groups/${req.groupId}`;
    const requestData = this.updateExpenseGroupReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.updateExpenseGroupRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createOwnedExpenseGroup(req: CreateOwnedExpenseGroupReqType): any {
    const FUNCTION_URL = `v1/expense-groups/owned-groups`;
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        req,
        msgRqHdr
      );
      return Promise.resolve(this.CreateOwnedExpenseGroupRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  // Removed expense group member

  async removedExpensesGroupMember(req: RemovedExpenseGroupMemberReqType): any {
    const FUNCTION_URL = `v1/expense-groups/owned-groups/${req.groupId}/members/${req.memberId}/remove`;
    const requestData = this.removedExpenseGroupMemberReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.removedExpenseGroupMemberRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getExpenseGroupMembersList(req: GetExpenseGroupMembersList): any {
    const FUNCTION_URL = `v1/expense-groups/${
      req.groupId
    }/members?withGroupInfo=${req.withGroupInfo ? 'true' : 'false'}`;
    const requestData = this.getExpenseGroupMembersListReq(req);
    const msgRqHdr: APIHeaderType = {};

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
      return Promise.resolve(this.getExpenseGroupMembersListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async addExpenseGroupMember(req: AddGroupMemberExpenseReqType): any {
    const FUNCTION_URL = `v1/expense-groups/owned-groups/${req.groupId}/members`;
    const requestData = this.addExpenseGroupMemberReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.addExpenseGroupMemberRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async closeExpenseGroup(req: CloseGroupMemberExpenseReqType): any {
    const FUNCTION_URL = `v1/expense-groups/owned-groups/${req.groupId}/close`;
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        {
          Action: 'CloseExpenseGroup',
        },
        msgRqHdr
      );
      return Promise.resolve(this.closeExpenseGroupMemberRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateCloseExpenseGroup(req: CloseGroupMemberExpenseReqType): any {
    const FUNCTION_URL = `v1/expense-groups/owned-groups/${req.groupId}/close/validate`;
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        {
          Action: 'ValidateCloseExpenseGroup',
        },
        msgRqHdr,
        {},
        {},
        true
      );
      return Promise.resolve(this.validateCloseExpenseGroupMemberRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async rejectReceivedShare(req: rejectReceivedShareReqType): any {
    const FUNCTION_URL = `v1/expense-groups/${req.groupId}/shares/received/${req.shareId}/reject`;
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        {
          Action: 'Reject',
        },
        msgRqHdr
      );
      return Promise.resolve(this.rejectReceivedShareRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async markSharesAsSettled(req: markSharesAsSettledReqType): any {
    const FUNCTION_URL = `v1/expense-groups/${req.groupId}/expenses/sent/${req.expenseId}/shares/mark-as-settled`;
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        {
          shares: req.shares,
        },
        msgRqHdr
      );
      return Promise.resolve(this.markSharesAsSettledRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async leaveGroupAsMember(req: LeaveGroupAsMemberResType): any {
    const FUNCTION_URL = `v1/expense-groups/my-groups/${req.groupId}/leave`;
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        {
          Action: 'LeaveExpenseGroup',
        },
        msgRqHdr
      );
      return Promise.resolve(this.leaveGroupAsMemberRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async walletToWalletBulkValidation(
    req: WalletToWalletBulkValidationReqType
  ): any {
    const FUNCTION_URL = 'v1/transfers/wallet-to-wallet/bulk/validate';
    const requestData = this.walletToWalletBulkValidationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SPLITWISE,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.walletToWalletBulkValidationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getBulkSettlementsStatus(req: BulkSettlementsStatusReqType): any {
    const FUNCTION_URL = `v1/expense-groups/${req.groupId}/settlements/${req.bulkTransactionId}`;
    const requestData = this.getBulkSettlementsStatusReq(req);
    const msgRqHdr: APIHeaderType = {};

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
      return Promise.resolve(this.getBulkSettlementsStatusRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Splitwise;
