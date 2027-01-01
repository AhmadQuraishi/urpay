import {isNumber, sortBy, uniqBy} from 'lodash';
import moment from 'moment/moment';

import {AVATAR_SIZES} from 'src/v2/components/atoms/avatar/constants';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {
  GetSavedSadadBillsResType,
  SadadBillerDetailsType,
  SadadBillersListType,
  SadadBillerType,
  SadadSavedBillType,
  SadadScheduledConfigT,
  ScheduleBillStatus,
  ScheduleSadadBillReqType,
} from 'src/v2/features/sadad/api/types';
import type {
  FrequencyAPIParamsT,
  ScheduleFieldsT,
} from 'src/v2/features/sadad/components/scheduleFields/types';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'src/util';
import languageUtil from 'src/util/languageUtil';
import type {SadadConfigT} from 'src/util/types.remote-config';

import {
  BILL_CASES,
  BILL_STATUSES,
  BILL_TYPES,
  ORDER_BY,
  PAYMENT_TYPES,
  SCHEDULE_USER_STATUS,
  SERVICES_META,
  SORT_BY,
} from './constants';
import {MergedBillT, OrderByT, SortByT} from './types';
import {RootReducer} from '../../../../../App';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import type {ScheduleRouteT} from './types';
import {SCHEDULE_FR} from 'src/v2/features/sadad/components/scheduleFields';
import {mmkvStorage} from 'src/hooks';
import {SuccessResponseT} from 'src/api/index.types';
import {getUserWallets} from 'src/redux/redux.selectors';

class Utils {
  Providers: SadadBillersListType = [];
  Config: SadadConfigT | undefined;

  ValidateBillAlias = (alias: string): boolean => {
    return /^[0-9a-zA-Zء-ي ]+$/.test(alias);
  };

  GetBillIcon = (billerId: string): string => {
    if (!this.Config?.logoUrl) {
      this.Config = Util.RemoteConfig.getSadadConfig();
    }
    return this.Config.logoUrl?.replace('{BILLER_ID}', billerId);
  };

  GetBillName = ({
    alias,
    billerNameEn,
    billerNameAr,
  }: Partial<SadadSavedBillType>): string => {
    return (
      alias ||
      languageUtil.GetVariableTranslation({
        en: billerNameEn,
        ar: billerNameAr,
      }) ||
      '---'
    );
  };

  GetBillStatusText = (
    status: string,
    typeOfPayment: 'POSTPAID' | 'PREPAID',
    AppStylesV2: any
  ): {status?: LabelTranslationType; statusColor?: string} => {
    if (typeOfPayment === PAYMENT_TYPES.PREPAID) {
      return {
        status: {key: 'Prepaid.Type'},
        statusColor: AppStylesV2.content_paragraph,
      };
    }

    switch (status) {
      case BILL_STATUSES.BILL_PAID:
        return {
          status: {key: 'Paid.Status'},
          statusColor: AppStylesV2.background_positive,
        };
      case BILL_STATUSES.BILL_UNPAID:
        return {
          status: {key: 'Unpaid.Status'},
          statusColor: AppStylesV2.content_negative,
        };
      case BILL_STATUSES.BILL_OVER_PD:
        return {
          status: {key: 'Overpaid.Status'},
          statusColor: AppStylesV2.content_paragraph,
        };
      case BILL_STATUSES.BILL_PARTIAL_PD:
        return {
          status: {key: 'sadad.billStatusCode.BillPartialPd'},
          statusColor: AppStylesV2.secondary_yellow,
        };
      default:
        return {};
    }
  };

  GetScheduleStatusText = (
    status: string,
    AppStylesV2: any
  ): {status?: LabelTranslationType; statusColor?: string} => {
    switch (status) {
      case SCHEDULE_USER_STATUS.PAID:
        return {
          status: {key: 'Paid.Status'},
          statusColor: AppStylesV2.background_positive,
        };
      case SCHEDULE_USER_STATUS.LIMIT_EXCEEDED:
        return {
          status: {key: 'Sadad.LimitExceeded.Status'},
          statusColor: AppStylesV2.content_negative,
        };
      case SCHEDULE_USER_STATUS.PARTIAL_PAYMENT_NOT_ALLOWED:
        return {
          status: {key: 'PartialPaymentNotAllowed.Status'},
          statusColor: AppStylesV2.content_negative,
        };
      case SCHEDULE_USER_STATUS.FAILED:
        return {
          status: {key: 'Failed.Status'},
          statusColor: AppStylesV2.content_negative,
        };
      case SCHEDULE_USER_STATUS.INSUFFICIENT_BALANCE:
        return {
          status: {key: 'Sadad.Insufficientbalance.Status'},
          statusColor: AppStylesV2.content_negative,
        };
      case SCHEDULE_USER_STATUS.PARTIALLY_PAID:
        return {
          status: {key: 'Sadad.PartiallyPaid.Status'},
          statusColor: AppStylesV2.background_positive,
        };
      case SCHEDULE_USER_STATUS.UPCOMING:
        return {
          status: {key: 'Sadad.UnderProcessing.Status'},
          statusColor: AppStylesV2.background_positive,
        };
      default:
        return {};
    }
  };

  GetDueDate = (
    dueDate?: string,
    format: string = 'DD/MM/YYYY'
  ): {
    date: LabelTranslationType;
    color: string;
    formatted?: LabelTranslationType;
  } => {
    const {AppStylesV2} = useTheme();
    const billDueDate = dueDate && moment(dueDate);
    let date: LabelTranslationType;

    if (billDueDate && billDueDate.isValid?.()) {
      const formatted = billDueDate.format(format);
      const daysLeft = Util.Functions.dateDifference(dueDate);
      if (daysLeft === 0) {
        date = {key: 'Sadad.Today'};
      } else if (daysLeft === 1) {
        date = {key: 'Sadad.DayLeft', interpolationMap: {value: 1}};
      } else if (daysLeft >= 2 && daysLeft <= 5) {
        date = {key: 'Sadad.DaysLeft', interpolationMap: {value: daysLeft}};
      } else if (daysLeft === -1) {
        date = {key: 'Sadad.DaysLate', interpolationMap: {value: 1}};
      } else if (daysLeft >= -5 && daysLeft <= -2) {
        date = {key: 'Sadad.DaysLate', interpolationMap: {value: -daysLeft}};
      } else {
        date = formatted;
      }
      return {
        formatted,
        date,
        color:
          daysLeft > 5
            ? AppStylesV2.content_heading
            : AppStylesV2.content_negative,
      };
    }
    return {
      date: '',
      color: '',
    };
  };

  GetTransactionType = (
    bill: SadadSavedBillType & {billEntered: string}
  ): string => {
    const billAmount = parseFloat(bill.billAmount as string);
    const billEntered = parseFloat(bill.billEntered);
    if (billAmount === 0) {
      return 'ADVANCE';
    } else if (billAmount > billEntered) {
      return 'PARTIAL_PAYMENT';
    } else if (billAmount < billEntered) {
      return 'OVER_PAYMENT';
    } else {
      return 'PAY';
    }
  };

  GetValidatePaymentsReq = (bills: any = []): any => {
    return bills.map((bill) => {
      const {billNumber, typeOfPayment, billingAccount, billerId, billEntered} =
        bill || {};
      return {
        billerId,
        typeOfPayment: typeOfPayment || PAYMENT_TYPES.POSTPAID,
        billAmount: {
          currency: 'SAR',
          value: Number(billEntered),
        },
        sadadTransactionType: this.GetTransactionType(bill),
        billNumber,
        billingAccount,
      };
    });
  };

  GetBillNumber = ({
    billNumber,
    billerId,
  }: {
    billNumber: string;
    billerId: string;
  }): string => {
    if (
      billerId === '001' &&
      (billNumber?.length === 9 || billNumber?.length === 10)
    ) {
      billNumber.padStart(11, '0');
    }
    return billNumber;
  };

  GetAmountError = ({
    billAmount,
    minPaymentAmount,
    maxPaymentAmount,
    exactPaymentRequired,
    amount,
  }: any): LabelTranslationType | void => {
    maxPaymentAmount = parseFloat(maxPaymentAmount);
    minPaymentAmount = parseFloat(minPaymentAmount);
    billAmount = parseFloat(billAmount);
    if (isNaN(amount)) {
      return {key: 'topUp.messages.11'};
    }
    amount = parseFloat(amount);
    if (exactPaymentRequired && amount !== billAmount) {
      return {key: 'Something went wrong'};
    }
    if (isNumber(minPaymentAmount) && amount < minPaymentAmount) {
      return {
        key: 'Sadad.InsufficientBalance2.Description',
        interpolationMap: {
          value: minPaymentAmount,
        },
      };
    }
    if (isNumber(maxPaymentAmount) && amount > maxPaymentAmount) {
      return {
        key: 'Sadad.InsufficientBalance3.Description',
        interpolationMap: {
          value1: minPaymentAmount,
          value2: maxPaymentAmount,
        },
      };
    }
  };

  IsAmountValid = (amount: string | number): boolean => {
    return (
      !isNaN(parseFloat(amount as string)) && parseFloat(amount as string) > 0
    );
  };

  IsDueBill = (
    amount: string | number,
    typeOfPayment: 'POSTPAID' | 'PREPAID' = PAYMENT_TYPES.POSTPAID
  ): boolean => {
    return (
      this.IsAmountValid(amount) && typeOfPayment === PAYMENT_TYPES.POSTPAID
    );
  };

  GetBillCase = ({
    billStatusCode,
    exactPaymentRequired,
    typeOfPayment,
    billAmount,
  }: any): string => {
    if (billStatusCode === BILL_STATUSES.BILL_DEACTIVE) {
      return BILL_CASES.DEACTIVATED;
    }
    if (exactPaymentRequired) {
      if (this.IsAmountValid(billAmount)) {
        return BILL_CASES.PAY_EXACT;
      }
      return '';
    }
    if (typeOfPayment === PAYMENT_TYPES.PREPAID) {
      return BILL_CASES.PREPAID_BILL;
    }
    return (
      {
        [BILL_STATUSES.BILL_UNPAID]: BILL_CASES.UNPAID_ACCEPTS_PARTIAL,
        [BILL_STATUSES.BILL_PAID]: BILL_CASES.PAID_ACCEPTS_OVERPAY,
        [BILL_STATUSES.BILL_OVER_PD]: BILL_CASES.OVERPAID_ACCEPTS_OVERPAY,
        [BILL_STATUSES.BILL_PARTIAL_PD]: BILL_CASES.PARTIALLY_PAID,
      }[billStatusCode] || ''
    );
  };

  GroupBillersByService = (
    AppStylesV2: any,
    list?: SadadBillersListType
  ): ICellViewProps[] => {
    const mapped = uniqBy(list || this.Providers || [], 'serviceTypeEn')
      .map((item) => ({
        item,
        id: item.serviceTypeEn,
        avatar: {
          ...(SERVICES_META[item.serviceTypeEn] || SERVICES_META.Other),
          size: AVATAR_SIZES.SMALL,
          fill: AppStylesV2.eid_solid_white,
        },
        title: languageUtil.GetVariableTranslation({
          ar: item.serviceTypeAr,
          en: item.serviceTypeEn,
        }),
      }))
      .filter((item) => !!item.id) as ICellViewProps[];
    const other = mapped.splice(
      mapped.findIndex((item) => item.title === 'Other'),
      1
    );
    return [...mapped, ...(other || [])];
  };

  PayBillAction = (
    bill: Partial<MergedBillT>,
    provider: SadadBillerType | SadadBillerDetailsType,
    extraParams: Object = {}
  ): any => {
    const {
      billStatusCode,
      typeOfPayment,
      billRecordsList,
      billAmount,
      paymentAllowedValues,
    } = bill || {};
    const {exactPaymentRequired} = billRecordsList?.[0] || {};
    const billCase = this.GetBillCase({
      billStatusCode,
      exactPaymentRequired,
      typeOfPayment,
      billAmount,
    });
    switch (billCase) {
      case BILL_CASES.PAY_EXACT:
        return () =>
          Util.Functions.navigation.navigate(
            PrivateRoutes.SADAD.PAY_CONFIRMATION,
            {
              bills: [{...bill, billEntered: billAmount, provider}],
              ...extraParams,
            }
          );
      case BILL_CASES.PREPAID_BILL:
      case BILL_CASES.UNPAID_ACCEPTS_PARTIAL:
      case BILL_CASES.PARTIALLY_PAID:
      case BILL_CASES.PAID_ACCEPTS_OVERPAY:
      case BILL_CASES.OVERPAID_ACCEPTS_OVERPAY:
        const nextScreen = paymentAllowedValues
          ? PrivateRoutes.SADAD.SELECT_AMOUNT
          : PrivateRoutes.SADAD.ENTER_AMOUNT;
        return () =>
          Util.Functions.navigation.navigate(nextScreen, {
            bill,
            provider,
            billCase,
            ...extraParams,
          });
    }
  };

  GetDueBills = ({
    bills,
  }: {
    bills: Array<SadadSavedBillType>;
  }): Array<SadadSavedBillType> => {
    return bills?.filter((item) =>
      this.IsDueBill(item.billAmount!, item.typeOfPayment)
    );
  };

  FilterBills = ({
    bills,
    filters,
  }: {
    bills: SadadSavedBillType[];
    filters: string[];
  }): SadadSavedBillType[] => {
    if (!filters?.length || filters?.[0] === 'All') {
      return bills;
    }
    const group = this.Providers.reduce((acu: Object, provider) => {
      if (acu[provider.serviceTypeEn]) {
        acu[provider.serviceTypeEn][provider.billerId] = provider;
      } else {
        acu[provider.serviceTypeEn] = {[provider.billerId]: provider};
      }
      return acu;
    }, {});
    const filtered: SadadSavedBillType[] = [];
    for (let filter of filters) {
      const found = group[filter];
      if (found) {
        for (let bill of bills) {
          if (found[bill.billerId]) {
            filtered.push(bill);
          }
        }
      }
    }
    return filtered;
  };

  SortBills = ({
    sortBy,
    orderBy,
    bills = [],
  }: {
    sortBy: SortByT;
    orderBy: OrderByT;
    bills: SadadSavedBillType[];
  }): SadadSavedBillType[] => {
    if (sortBy === SORT_BY.COST && orderBy) {
      const {prepaid, postpaid, invalid} = bills.reduce(
        (prev, bill) => {
          if (bill.typeOfPayment === PAYMENT_TYPES.PREPAID) {
            prev.prepaid.push(bill);
          } else if (!isNaN(parseFloat(bill.billAmount as string))) {
            prev.postpaid.push(bill);
          } else {
            prev.invalid.push(bill);
          }
          return prev;
        },
        {prepaid: [], postpaid: [], invalid: []} as {
          prepaid: SadadSavedBillType[];
          postpaid: SadadSavedBillType[];
          invalid: SadadSavedBillType[];
        }
      );
      const sortedByCost = postpaid.sort((a, b) => {
        const amountA = parseFloat(a.billAmount as string);
        const amountB = parseFloat(b.billAmount as string);
        return orderBy === ORDER_BY.ASC ? amountA - amountB : amountB - amountA;
      });
      return [...sortedByCost, ...prepaid, ...invalid];
    }
    if (sortBy === SORT_BY.DUE_DATE && orderBy) {
      const isValidDate = (date: string) =>
        moment(date, moment.ISO_8601, true).isValid();
      return bills.slice().sort((a, b) => {
        if (a.typeOfPayment === b.typeOfPayment) {
          if (a.typeOfPayment === PAYMENT_TYPES.POSTPAID) {
            if (!isValidDate(a.dueDate!)) {
              return 1;
            }
            if (!isValidDate(b.dueDate!)) {
              return -1;
            }
            const diff = moment(b.dueDate).diff(moment(a.dueDate));
            return orderBy === ORDER_BY.ASC ? diff : -diff;
          }
          return 0;
        }
        return a.typeOfPayment === PAYMENT_TYPES.POSTPAID ? -1 : 1;
      });
    }
    return bills;
  };

  GetBillDetails = async (
    bill: Partial<SadadSavedBillType>
  ): Promise<MergedBillT> => {
    try {
      const userPOINumber = RootReducer.getState()?.UserDetails?.poiNumber;
      const response = await API.API_Calls.SADADv2.GetSadadBillDetails({
        serviceType: bill.serviceType!,
        billNumber: bill.billNumber!,
        billingAccount: bill.billingAccount!,
        billerID: bill.billerId!,
        IDNumber: userPOINumber,
        IDType: Util.Functions.GetIDType(userPOINumber),
        TypeOfPmt: BILL_TYPES[bill.typeOfPayment!] || PAYMENT_TYPES.POSTPAID,
        AssociateFlag: 'N',
      });
      if (response.withError) {
        throw response;
      }
      const billReturned = response.body;
      // @ts-ignore
      return {
        ...(bill || {}),
        ...(billReturned || {}),
        ...(billReturned?.billRecordsList?.[0] || {}),
        billNumber: bill.billNumber!,
        billingAccount: bill.billingAccount!,
      };
    } catch (e: any) {
      console.error({GetBillDetailsError: e, message: e?.message});
      throw e;
    }
  };

  GetIDType = (consumerId: string): string => {
    return {
      [Util.Constants.POI_TYPES.NATION_ID]: '01',
      [Util.Constants.POI_TYPES.IQAMA]: '02',
      [Util.Constants.POI_TYPES.Border_Number]: '03',
    }[Util.Functions.GetIDType(consumerId)];
  };

  GetProviders = async (): Promise<any> => {
    try {
      const response = await API.API_Calls.SADADv2.GetSadadBillersList();
      if (response.withError) {
        throw response;
      }
      this.Providers = response?.body?.SADADBillersList || [];
    } catch (e: any) {
      console.error({GetProvidersError: e, message: e?.message});
      RootReducer.dispatch(
        SetToast(API.getErrorMessage(e.errorCode, e), 'danger')
      );
      return e;
    }
  };

  GetBillsList = async (
    isRefresh: boolean
  ): Promise<SuccessResponseT<GetSavedSadadBillsResType>> => {
    return new Promise(async (resolve, reject) => {
      try {
        let response =
          await API.API_Calls.SADADv2.GetSavedSadadBills(isRefresh);
        if (response.withError) {
          reject(response);
        } else {
          const body = response?.body;
          if (body?.sadadBills?.length) {
            //mapping to handle the case where an unsaved but payable is returned which don't have billId.
            const list = body.sadadBills?.map((bill) => {
              return {
                ...(bill || {}),
                billId:
                  bill.billId ||
                  `${bill.billerId}-${bill.billingAccount || bill.billNumber}`,
              };
            });
            body.sadadBills = sortBy(list, (bill) =>
              SadadUtils.IsDueBill(bill.billAmount!, bill.typeOfPayment) ? 0 : 1
            );
          }
          const dueBillsCount =
            SadadUtils.GetDueBills({bills: body.sadadBills || []})?.length || 0;
          mmkvStorage.set('lastDueBillCheckTime', moment().toISOString());
          mmkvStorage.set('sadadDueBillsCount', dueBillsCount);
          resolve({...response, body});
        }
      } catch (e) {
        reject(e);
      }
    });
  };

  FindProvider = (billerId: string): SadadBillerType | undefined => {
    return this.Providers.find((provider) => provider.billerId === billerId);
  };

  IsRecurringBill = (bill: MergedBillT): boolean => {
    return !!bill.isRecurring;
  };

  FindBillFromList = async (
    bill: SadadSavedBillType | MergedBillT
  ): Promise<SadadSavedBillType | undefined> => {
    try {
      const response = await API.API_Calls.SADADv2.GetSavedSadadBills();
      if (response.withError) {
        throw response;
      }
      return response.body?.sadadBills?.find((item) => {
        if (item.billNumber && bill.billNumber) {
          return item.billNumber === bill.billNumber;
        }
        if (item.billingAccount && bill.billingAccount) {
          return item.billingAccount === bill.billingAccount;
        }
        return false;
      });
    } catch (e: any) {
      console.error({FindBillFromListError: e, message: e?.message});
      RootReducer.dispatch(
        SetToast(API.getErrorMessage(e.errorCode, e), 'danger')
      );
    }
  };

  GetScheduleParams = (frequencyInfo: ScheduleFieldsT): FrequencyAPIParamsT => {
    const {
      frequency,
      executionDate,
      startDate,
      endDate,
      executionDay,
      weekDay,
    } = frequencyInfo || {};
    const params: FrequencyAPIParamsT = {
      paymentFrequency: frequency,
    };
    if (frequency === SCHEDULE_FR.ONCE) {
      params.executionDate = moment(executionDate)
        .locale('en')
        .format('DD-MM-YYYY');
    } else {
      params.startDate = moment
        .utc(startDate)
        .locale('en')
        .date(Number(executionDay))
        .format('DD-MM-YYYY');
      params.endDate = moment
        .utc(endDate)
        .locale('en')
        .date(Number(executionDay))
        .format('DD-MM-YYYY');
      switch (frequency) {
        case SCHEDULE_FR.MONTHLY:
          params.executionDay = parseInt(executionDay!, 10);
          params.monthDay = parseInt(executionDay!, 10);
          break;
        case SCHEDULE_FR.BIWEEKLY:
        case SCHEDULE_FR.WEEKLY:
          params.weekDay = weekDay;
          break;
      }
    }
    return params;
  };

  GetScheduleAPIParams = ({
    maximumAmount,
    allowPartialPayment,
    bill,
    frequencyInfo,
  }: ScheduleRouteT): ScheduleSadadBillReqType => {
    const userWallets = getUserWallets(RootReducer.getState());
    return {
      walletNumber: userWallets[0].id,
      allowPartialPayment,
      transactionRequestType: 'SADAD_BILL_PAYMENT',
      typeOfPmt: PAYMENT_TYPES.POSTPAID,
      maximumAmount: Number(maximumAmount),
      billId: bill.billId,
      billPaymentDetails: {
        billerId: bill.billerId || bill.billerID,
        billingAccount: bill.billingAccount,
        billNumber: bill.billNumber,
        billerName: bill.billerNameEn!,
        billNickname: bill.alias ?? '',
      },
      ...this.GetScheduleParams(frequencyInfo),
    };
  };

  GetScheduleConfig = async ({
    status,
    paymentTargetId,
    limit = 30,
  }: {
    status?: ScheduleBillStatus[];
    limit?: number;
    paymentTargetId?: string;
  }) => {
    return new Promise<{list: SadadScheduledConfigT[]; count: number}>(
      async (resolve, reject) => {
        try {
          const response = await API.API_Calls.SADADv2.GetSadadScheduledBills({
            featurePaymentType: 'SADAD',
            offset: 0,
            limit,
            status,
            paymentTargetId,
          });
          if (response.withError) {
            throw response;
          }
          const {scheduledPayment, count} = response.body || {};
          const list = scheduledPayment?.map((item) => {
            const {paymentDetails} = item || {};
            const details =
              typeof paymentDetails === 'string'
                ? JSON.parse(paymentDetails)
                : paymentDetails;
            return {
              ...item,
              paymentDetails: details,
            };
          });
          resolve({
            count,
            list,
          });
        } catch (e: any) {
          console.error({GetScheduleConfigError: e, message: e?.message});
          reject(e);
        }
      }
    );
  };
}

const SadadUtils = new Utils();

export default SadadUtils;
