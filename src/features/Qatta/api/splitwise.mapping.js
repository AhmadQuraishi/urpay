// @flow
import type {APIResponseStructureType, APIResponseType} from 'src/util/types';
import type {
  CreateExpenseGroupResType,
  CreateExpenseSharesReqType,
  CreateExpenseSharesResType,
  CloseExpenseGroupReqType,
  GetExpenseGroupMembersReqType,
  GetExpenseGroupMembersResType,
  GetUserGroupExpenseSharesListResType,
  SettleExpenseShareResType,
  CloseExpenseGroupResType,
  ExecuteMoneyTransfarReqType,
  ExecuteMoneyTransferNetSettlementReqType,
  ExecuteMoneyTransferNetSettlementResType,
  CheckTransactionSplitShareResType,
  CheckTransactionSplitShareReqType,
  EditExpenseSharesReqType,
  LeaveGroupReqType,
  LeaveGroupResType,
  ShowLeaveOptionForCreatorReqType,
  ShowLeaveOptionForCreatorResType,
  GetSentExpensesReqType,
  GetSentExpensesResType,
  ValidateGroupMemberMobileReqType,
  ValidateGroupMemberMobileResType,
  getSentExpenseSharesReqType,
  getSentExpenseSharesResType,
  GetReceivedExpensesResType,
  GetReceivedExpensesReqType,
  GetPayExpenseResType,
  GetExpenseGroupMembersList,
  GetExpenseGroupMembersListResType,
  GetGroupQattaExpensesReqType,
  GetGroupQattaExpenseResType,
  UpdateExpenseGroupReqType,
  UpdateExpenseGroupResType,
  AddGroupMemberExpenseReqType,
  AddGroupMemberExpenseResType,
  CloseGroupMemberExpenseResType,
  CloseGroupMemberExpenseReqType,
  LeaveGroupAsMemberReqType,
  LeaveGroupAsMemberResType,
  WalletToWalletBulkValidationReqType,
  WalletToWalletBulkValidationResType,
  ValidateCloseGroupMemberExpenseResType,
  AddMemberToExpenseGroupResType,
  GetUserExpenseGroupBalanceDetailsReqType,
} from './splitwise.types';
import moment from 'moment/moment';

class SplitwiseMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  createExpenseGroupReq(req: any): * {
    return {
      groupAvatar: req.groupAvatar,
      groupCurrency: req.groupCurrency,
      groupName: req.groupName,
      groupType: req.groupType,
      groupOwnerWalletId: req.groupOwnerWalletId,
    };
  }

  createExpenseGroupRes(
    res: any
  ): {body: CreateExpenseGroupResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        id: body.groupId,
      },
    };
  }

  addMemberToExpenseGroupReq(req): * {
    return {
      addMembersList: req.addMembersList,
    };
  }

  addMemberToExpenseGroupRes(
    res: any
  ): {body: AddMemberToExpenseGroupResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      membersDetails: body.membersDetails.map((x) => {
        return {
          groupId: x.groupId,
          memberCategory: x.memberCategory,
          memberId: x.memberId,
          memberStatus: x.memberStatus,
          memberType: x.memberType,
          mobile: x.mobile,
          nickName: x.nickName,
          requestId: x.requestId,
          requestStatus: x.requestStatus,
          userPartyId: x.userPartyId,
        };
      }),
    };
  }

  createExpenseSharesReq(req: CreateExpenseSharesReqType): * {
    return {
      expenseAmount: req.expenseAmount,
      expenseCategory: req.expenseCategory,
      expenseCurrency: req.expenseCurrency,
      expenseDateTime: moment(new Date())
        .format('YYYY-MM-DD hh:mm:ss')
        .toString(),
      expenseDescription: req.expenseDescription,
      expenseName: req.expenseName,
      expensePaidByPartyId: req.expensePaidByPartyId,
      expenseReceipt: req.expenseReceipt,
      expensePaidByMobileNumber: req.expensePaidByMobileNumber,
      expenseSplitMethod: req.expenseSplitMethod,
      expenseTransactionId: req.expenseTransactionId,
      expenseCreatedByMobileNumber: req.expenseCreatedByMobileNumber,
      expenseCreatedByWalletNumber: req.expenseCreatedByWalletNumber,
      sharesList: req.sharesList.map((element) => ({
        shareGroupId: element.shareGroupId,
        shareAmount: element.shareAmount,
        shareCurrency: element.shareCurrency,
        sharePartyId: element.sharePartyId,
        sharePayToPartyId: element.sharePayToPartyId,
        sharePercentage:
          element.sharePercentage === undefined
            ? element.sharePercentage
            : Number(element.sharePercentage),
        shareSharesNumber:
          element.shareSharesNumber === undefined
            ? undefined
            : Number(element.shareSharesNumber),
        shareMobileNumber:
          element.sharePartyId !== undefined
            ? undefined
            : element.shareMobileNumber,
      })),
    };
  }

  createExpenseSharesRes(
    res: any
  ): {body: CreateExpenseSharesResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        id: body.expenseId,
      },
    };
  }

  closeExpenseGroupReq(req: CloseExpenseGroupReqType) {
    return {
      groupId: req.groupId,
    };
  }

  closeExpenseGroupRes(
    res: any
  ): {body: CloseExpenseGroupResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  getExpenseGroupMembersReq(req: GetExpenseGroupMembersReqType) {
    return {
      memberStatus: req.memberStatus,
      leaveFlag: req.leaveFlag,
    };
  }

  getExpenseGroupMembersRes(
    res: any
  ): {body: GetExpenseGroupMembersResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      groupMembersList: body.members.map((x) => {
        return {
          groupId: x.groupId,
          memberCategory: x.memberCategory,
          memberId: x.memberId,
          memberStatus: x.memberStatus,
          memberType: x.memberType,
          mobile: x.mobile,
          nickName: x.nickName,
          requestId: x.requestId,
          requestStatus: x.requestStatus,
          userPartyId: x.userPartyId,
        };
      }),
    };
  }

  getUserExpenseGroupsWithBalanceReq(
    req: GetUserExpenseGroupsWithBalanceReqType
  ) {
    return {
      offset: req.offset,
      limit: req.limit,
      outputType: req.outputType,
      groupStatus: req.groupStatus?.join(','),
    };
  }

  getUserExpenseGroupsWithBalanceRes(
    res: any
  ): {body: GetUserExpenseGroupsWithBalanceResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      allGroupsBalanceAmountOwe: res.body.allGroupsBalanceAmountOwe,
      allGroupsBalanceAmountOwed: res.body.allGroupsBalanceAmountOwed,
      individualGroup: {
        groupId: res.body.individualGroup?.groupId,
        groupName: res.body.individualGroup?.groupName,
        groupType: res.body.individualGroup?.groupType,
        groupAvatar: res.body.individualGroup?.groupAvatar,
        groupCurrency: res.body.individualGroup?.groupCurrency,
        groupBalanceAmount: res.body.individualGroup?.groupBalanceAmount,
        groupBalanceStatus: res.body.individualGroup?.groupBalanceStatus,
        groupBalanceAmountOwe: res.body.individualGroup?.groupBalanceAmountOwe,
        groupBalanceAmountOwed:
          res.body.individualGroup?.groupBalanceAmountOwed,
        memberId: res.body.individualGroup?.memberId,
        groupCount: res.body.individualGroup?.groupCount,
      },
      count: res.body.count,
      groups: res.body.groups.map((x) => {
        return {
          id: x.groupId,
          groupAvatar: x.groupAvatar,
          groupBalanceAmount: x?.groupBalanceAmount,
          groupBalanceAmountOwe: x?.groupBalanceAmountOwe,
          groupBalanceAmountOwed: x?.groupBalanceAmountOwed,
          groupBalanceStatus: x?.groupBalanceStatus,
          groupCurrency: x.groupCurrency,
          groupId: x.groupId,
          groupCount: x.groupCount,
          groupMembersList: x.groupMembersList?.map((member) => {
            return {
              groupId: member.groupId,
              memberId: member.memberId,
              mobile: member.mobile,
              leaveFlag: member.leaveFlag,
              nickName: member.nickName,
              userPartyId: member.userPartyId,
            };
          }),
          groupName: x.groupName,
          groupOwnerPartyId: x.groupOwnerPartyId,
          groupStatus: x.groupStatus,
          groupType: x.groupType,
          memberId: x?.memberId,
          leaveFlag: x?.leaveFlag,
        };
      }),
    };
  }

  getUserExpenseGroupBalanceDetailsReq(
    req: GetUserExpenseGroupBalanceDetailsReqType
  ): GetUserExpenseGroupBalanceDetailsReqType {
    return {
      allMembers: req.allMembers,
      groupId: req.groupId,
      recordType: req.recordType,
    };
  }

  getUserExpenseGroupBalanceDetailsRes(res: any): {
    body: GetUserExpenseGroupBalanceDetailsResType | null,
  } & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        balanceDetails:
          body.balanceDetails === undefined ? [] : body.balanceDetails,
        requesterGroupMember: body.requesterGroupMember,
      },
    };
  }

  getUserGroupExpenseSharesListReq(req: GetUserGroupExpenseSharesListReqType) {
    return {
      expenseId: req?.expenseId,
      expenseSharesStatus: req?.expenseSharesStatus,
      outputType: req.outputType,
      limit: req.limit,
      offset: req.offset,
    };
  }

  getUserGroupExpenseSharesListRes(
    res: any
  ): {body: GetUserGroupExpenseSharesListResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      count: body.count,
      expenses: body.expenses.map((x) => {
        return {
          expenseAmount: x.expenseAmount,
          expenseCategory: x.expense,
          expenseCreatedByNickname: x.expenseCreatedByNickname,
          expenseCreatedByPartyId: x.expenseCreatedByPartyId,
          expenseCreatedByMobile: x.expenseCreatedByMobile,
          expenseCurrency: x.expenseCurrency,
          expenseDateTime: x.expenseDateTime,
          expenseDescription: x.expenseDescription,
          expenseId: x.expenseId,
          expenseName: x.expenseName,
          expensePaidByNickname: x.expensePaidByNickname,
          expensePaidByPartyId: x.expensePaidByPartyId,
          expenseSplitMethod: x.expenseSplitMethod,
          expensePaidByPartyMobile: x.expensePaidByMobile,
          groupId: x.groupId,
          isEditable: x.isEditable,
          isSettled: x.isSettled,
          shares: x.shares?.map((share) => {
            return {
              expenseId: share.expenseId,
              groupId: share.groupId,
              payToPartyId: share.payToPartyId,
              payToPartyNickname: share.payToNickname,
              sharePartyNickname: share.shareNickname,
              shareNickname: share.shareNickname,
              settledDateTime: share.settledDateTime,
              shareAmount: share.shareAmount,
              shareCurrency: share.shareCurrency,
              shareId: share.shareId,
              sharePartyId: share.sharePartyId,
              sharePartyMobile: share.shareMobile,
              sharePercentage: share.sharePercentage,
              shareSettled: share.shareSettled,
              shareSharesNumber: share.shareSharesNumber,
              payToPartyMobile: share.payToMobile,
            };
          }),
          userAmount: x?.userAmount,
        };
      }),
    };
  }

  settleExpenseShareReq(req: SettleExpenseShareReqType) {
    return {
      sharePartyId: req.sharePartyId,
      shareMobile: req.shareMobile,
    };
  }

  settleExpenseShareRes(
    res: any
  ): {body: SettleExpenseShareResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  getAllGroupsWithBalanceRes(
    res: any
  ): {body: GetAllGroupsWithBalanceResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: {
        groups: body.groups.map((element) => ({
          id: element.groupId,
          groupAvatar: element.groupAvatar,
          groupBalanceAmount: element.groupBalanceAmount,
          groupBalanceAmountOwe: element.groupBalanceAmountOwe,
          groupBalanceAmountOwed: element.groupBalanceAmountOwed,
          groupBalanceStatus: element.groupBalanceStatus,
          groupCurrency: element.groupCurrency,
          groupId: element.groupId,
          groupMembersList: element.groupMembersList.map((innerElement) => ({
            groupId: innerElement.groupId,
            memberId: innerElement.memberId,
            mobile: innerElement.mobile,
            nickName: innerElement.nickName,
            userPartyId: innerElement.userPartyId,
          })),
          groupName: element.groupName,
          groupOwnerPartyId: element.groupOwnerPartyId,
          groupStatus: element.groupOwnerPartyId,
          groupType: element.groupOwnerPartyId,
          memberId: element.groupOwnerPartyId,
        })),
      },
    };
  }

  sendExpenseReminderReq(req: SendExpenseReminderReqType) {
    return {
      groupId: req.groupId,
      expenseId: req.expenseId,
      shares: req.shares,
    };
  }

  sendExpenseReminderRes(
    res: any
  ): {body: SendExpenseReminderResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  executeMoneyTransfarReq(req: ExecuteMoneyTransfarReqType) {
    return {
      groupId: req.groupId,
      userOwesPartyId: req.userOwesPartyId,
      owesAmount: req.owesAmount,
      owesAmountCurrency: 'SAR',
      userOwesToPartyId: req.userOwesToPartyId,
      userOwesMobileNumber: req.userOwesMobileNumber,
      userOwesToMobileNumber: req.userOwesToMobileNumber,
    };
  }

  executeMoneyTransfarRes(
    res: any
  ): {body: ExecuteMoneyTransfarResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  executeMoneyTransferNetSettlementReq(
    req: ExecuteMoneyTransferNetSettlementReqType
  ): ExecuteMoneyTransferNetSettlementReqType {
    return {
      groupId: req.groupId,
      expenseId: req.expenseId,
      expenseSharesList: req.expenseSharesList,
    };
  }

  executeMoneyTransferNetSettlementRes(res: any): {
    body: ExecuteMoneyTransferNetSettlementResType | null,
  } & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: body,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  editExpenseSharesReq(req: any): EditExpenseSharesReqType {
    return {
      expenseAmount: req.expenseAmount,
      expenseCategory: req.expenseCategory,
      expenseCurrency: req.expenseCurrency,
      expenseDateTime: moment(new Date())
        .format('YYYY-MM-DD hh:mm:ss')
        .toString(),
      expenseDescription: req.expenseDescription,
      expenseName: req.expenseName,
      expenseId: req.expenseId,
      expensePaidByPartyId: req.expensePaidByPartyId,
      expenseReceipt: req.expenseReceipt,
      expenseSplitMethod: req.expenseSplitMethod,
      expenseTransactionId: req.expenseTransactionId,
      expenseCreatedByMobileNumber: req.expenseCreatedByMobileNumber,
      expenseCreatedByWalletNumber: req.expenseCreatedByWalletNumber,
      sharesList: req.sharesList.map((x) => ({
        shareAmount: x.shareAmount,
        shareCurrency: x.shareCurrency,
        shareMobile: x.shareMobileNumber,
        sharePartyId: x.sharePartyId,
        sharePayToMobile: x.sharePayToMobile,
        sharePayToPartyId: x.sharePayToPartyId,
        sharePercentage:
          x.sharePercentage === undefined
            ? undefined
            : Number(x.sharePercentage),
        shareSharesNumber:
          x.shareSharesNumber === undefined
            ? undefined
            : Number(x.shareSharesNumber),
      })),
    };
  }

  editExpenseSharesRes(res: any): {
    body: ExecuteMoneyTransferNetSettlementResType | null,
  } & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  checkTransactionSplitShareReq(req: CheckTransactionSplitShareReqType) {
    return {
      transactionId: req.transactionId,
      transactionRequestType: req.transactionRequestType,
    };
  }

  checkTransactionSplitShareRes(
    res: any
  ): {body: CheckTransactionSplitShareResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      alreadySplitted: body.alreadySplitted,
      showSplit: body.showSplit,
      transactionTypeAllowedSplit: body.transactionTypeAllowedSplit,
    };
  }

  leaveGroupReq(req: LeaveGroupReqType) {
    return {
      confirmLeave: req.confirmLeave,
    };
  }

  leaveGroupRes(res: any): {body: LeaveGroupResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      canLeave: body.canLeave,
    };
  }

  showLeaveOptionForCreatorReq(req: ShowLeaveOptionForCreatorReqType) {
    return {};
  }

  showLeaveOptionForCreatorRes(
    res: any
  ): {body: ShowLeaveOptionForCreatorResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      expensesSetteled: body.expensesSetteled,
    };
  }

  processExpenseSettlementRequestReq(
    req: ProcessExpenseSettlementRequestReqType
  ) {
    return {
      expenseId: req.expenseId,
      expenseSettlementType: req.expenseSettlementType,
    };
  }

  processExpenseSettlementRequestRes(
    res: any
  ): {body: ProcessExpenseSettlementRequestResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: body,
      };
    }
    return {body};
  }

  walletToWalletStatusInquiryReq(req: any): WalletToWalletStatusInquiryReqType {
    return {
      processId: req.processId,
    };
  }

  walletToWalletStatusInquiryRes(res: any): WalletToWalletStatusInquiryResType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return body;
  }
  getSentExpenseSharesReq(req: getSentExpenseSharesReqType) {
    return {
      expenseId: req.expenseId,
      groupId: req.groupId ?? '1',
      shareStatusCategory: req.shareStatusCategory,
      showExpenseSummary: req.showExpenseSummary,
    };
  }
  getSentExpenseSharesRes(
    res: any
  ): {body: getSentExpenseSharesResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    const validParticipants = body?.sentExpenseShares
      ?.filter(
        ({
          shareStatusCategory,
          lastReminderTimestamp,
          memberPartyId,
          memberMobile,
        }) =>
          shareStatusCategory === 'UNSETTLED' &&
          !moment().isSame(moment(lastReminderTimestamp), 'day') &&
          (memberPartyId || memberMobile)
      )
      .map(({shareId}) => shareId);

    body.canSendReminder =
      validParticipants?.length > 0 &&
      (!body?.sentExpense?.lastReminderTimestamp
        ? true
        : !moment().isSame(
            moment(body.sentExpense.lastReminderTimestamp),
            'day'
          ));

    return {
      withError: false,
      body: body,
    };
  }

  getSentExpensesReq(req: GetSentExpensesReqType) {
    return {
      expenseStatus: req.expenseStatus,
      limit: req.limit,
      offset: req.offset,
      withExtraInfo: req.withExtraInfo,
    };
  }

  getSentExpensesRes(
    res: any
  ): {body: GetSentExpensesResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  validateGroupMemberMobileRes(
    res: any
  ): {body: ValidateGroupMemberMobileResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }
  validateGroupMemberMobileReq(req: ValidateGroupMemberMobileReqType) {
    return {
      groupId: req?.groupId,
      Action: req?.Action,
    };
  }
  getReceivedExpenseSharesRes(
    res: any
  ): {body: GetReceivedExpenseSharesResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }
  getReceivedExpensesReq(req: GetReceivedExpensesReqType) {
    return {
      shareStatusCategory: req.shareStatusCategory,
      limit: req.limit,
      offset: req.offset,
      withExtraInfo: req.withExtraInfo,
    };
  }

  getReceivedExpensesRes(
    res: any
  ): {body: GetReceivedExpensesResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  createNewExpenseWithinExpenseGroupRes(
    res: any
  ): {body: getSentExpenseSharesResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  getPayExpensesReq(req: GetReceivedExpensesReqType) {
    return req.input;
  }

  getExpenseGroupMembersListReq(req: GetExpenseGroupMembersList) {
    return {
      groupId: req.groupId,
    };
  }

  getPayExpensesRes(
    res: any
  ): {body: GetPayExpenseResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  CreateOwnedExpenseGroupReq(req: CreateOwnedExpenseGroupReqType) {
    return {
      groupIconId: req.groupIconId,
      groupName: req.groupName,
      members: req.members,
    };
  }
  CreateOwnedExpenseGroupRes(
    res: any
  ): {body: CreateOwnedExpenseGroupResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  getGroupQattaExpensesReq(req: GetGroupQattaExpensesReqType) {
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
  ): {body: GetGroupQattaExpenseResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  updateExpenseGroupReq(req: UpdateExpenseGroupReqType) {
    return {
      groupIconId: req?.groupIconId,
      groupName: req?.groupName,
    };
  }

  updateExpenseGroupRes(
    res: any
  ): {body: UpdateExpenseGroupResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  removedExpenseGroupMemberReq(req: UpdateExpenseGroupReqType) {
    return req.request;
  }

  removedExpenseGroupMemberRes(
    res: any
  ): {body: RemovedExpenseGroupMemberResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }
  getExpenseGroupMembersListRes(
    res: any
  ): {body: GetExpenseGroupMembersListResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  addExpenseGroupMemberReq(req: AddGroupMemberExpenseReqType) {
    return req.request;
  }

  addExpenseGroupMemberRes(
    res: any
  ): {body: AddGroupMemberExpenseResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  closeExpenseGroupMemberReq(req: CloseGroupMemberExpenseReqType) {
    return req.request;
  }

  closeExpenseGroupMemberRes(
    res: any
  ): {body: CloseGroupMemberExpenseResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  validateCloseExpenseGroupMemberRes(
    res: any
  ): {body: ValidateCloseGroupMemberExpenseResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  rejectReceivedShareRes(
    res: any
  ): {body: rejectReceivedShareResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }
  markSharesAsSettledRes(
    res: any
  ): {body: markSharesAsSettledResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }
  leaveGroupAsMemberReq(req: LeaveGroupAsMemberReqType) {
    return req.request;
  }

  leaveGroupAsMemberRes(
    res: any
  ): {body: LeaveGroupAsMemberResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }
  walletToWalletBulkValidationReq(req: WalletToWalletBulkValidationReqType) {
    return req.request;
  }

  walletToWalletBulkValidationRes(
    res: any
  ): {body: WalletToWalletBulkValidationResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  getBulkSettlementsStatusReq(req: BulkSettlementsStatusReqType) {
    return {
      groupId: req.groupId,
      bulkTransactionId: req.bulkTransactionId,
    };
  }
  getBulkSettlementsStatusRes(
    res: any
  ): {body: BulkSettlementsStatusResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }
}

export default SplitwiseMapping;
