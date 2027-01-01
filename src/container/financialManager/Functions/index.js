import moment from 'moment';
import {Util} from 'urpay/utils';
import i18n from '../../../i18next/i18n';
import {AppStylesV2} from 'src/AppV2.style'; // constants issue
import languageUtil from 'urpay/utils/languageUtil';

export const UrpayCurrencies = ['SAR'];
export const UrpayPaspID = ['URPAY'];

export const checkAndReturnValues = (data) => {
  const stringValue = data?.toString();
  return stringValue?.length > 0 ? stringValue : undefined;
};

export const hasLowerPercentage = (data, limit = 15) => {
  if (!data || data?.length <= 0) {
    return false;
  }
  const total = getTotalValue(data);
  return data?.some(function (item) {
    return (item / total) * 100 <= limit;
  });
};

export const hasAllZeros = (data) => {
  if (!data || data?.length <= 0) {
    return false;
  }
  return data?.every((val) => val <= 0);
};

const getTotalValue = (data) => {
  return data.reduce((a, b) => a + b);
};

export const getPercentValue = (data, val) => {
  const total = getTotalValue(data);
  const percentValue = parseFloat((val / total) * 100).toFixed(1);
  return `${percentValue}%`;
};

export const getSortedArr = (arr, type = 'DESC') => {
  if (type === 'ASC') {
    return arr?.sort((a, b) => a - b);
  }
  return arr?.sort((a, b) => b - a);
};

export const getSortedArrOfObjects = (arr, key, type = 'DESC') => {
  if (type === 'ASC') {
    return arr?.sort((a, b) => parseFloat(a?.[key]) - parseFloat(b?.[key]));
  }
  return arr?.sort((a, b) => parseFloat(b?.[key]) - parseFloat(a?.[key]));
};

export const currencies = {
  SAR: 'SAR',
  USD: 'USD',
};

export const ChartColors = [
  '#E36386',
  '#FEAE76',
  '#00C1DE',
  '#F5A800',
  '#F1B1C2',
  '#FFD6BB',
  '#80E0EF',
  '#FAD380',
];

export const dummyChartData = {
  chartData: [100],
  chartColors: [AppStylesV2.content_paragraph],
};

export const accountTypes = {
  CURRENT_ACCOUNT: 'CurrentAccount',
  SAVINGS_ACCOUNT: 'SavingsAccount',
  CREDIT_CARD_ACCOUUNT: 'CreditCard',
};

export const sampleWeekData = [
  {label: 'SUNDAY', value: [0, 0]},
  {label: 'MONDAY', value: [0, 0]},
  {label: 'TUESDAY', value: [0, 0]},
  {label: 'WEDNESDAY', value: [0, 0]},
  {label: 'THURSDAY', value: [0, 0]},
  {label: 'FRIDAY', value: [0, 0]},
  {label: 'SATURDAY', value: [0, 0]},
];
export const sampleMonthData = [
  {label: 'WEEK1', value: [0, 0]},
  {label: 'WEEK2', value: [0, 0]},
  {label: 'WEEK3', value: [0, 0]},
  {label: 'WEEK4', value: [0, 0]},
];
export const sampleYearData = [
  {label: 'JANUARY', value: [0, 0]},
  {label: 'FEBRUARY', value: [0, 0]},
  {label: 'MARCH', value: [0, 0]},
  {label: 'APRIL', value: [0, 0]},
  {label: 'MAY', value: [0, 0]},
  {label: 'JUNE', value: [0, 0]},
  {label: 'JULY', value: [0, 0]},
  {label: 'AUGUST', value: [0, 0]},
  {label: 'SEPTEMBER', value: [0, 0]},
  {label: 'OCTOBER', value: [0, 0]},
  {label: 'NOVEMBER', value: [0, 0]},
  {label: 'DECEMBER', value: [0, 0]},
];

export const ViewTypes = {
  MONTHLY: 'MONTHLY',
  YEARLY: 'YEARLY',
  WEEKLY: 'WEEKLY',
};

export const weekData = {
  WEEK1: 'week1',
  WEEK2: 'week2',
  WEEK3: 'week3',
  WEEK4: 'week4',
};

export const daysData = {
  SUNDAY: 'sunday',
  MONDAY: 'monday',
  TUESDAY: 'tuesday',
  WEDNESDAY: 'wednesday',
  THURSDAY: 'thursday',
  FRIDAY: 'friday',
  SATURDAY: 'saturday',
};

export const monthlyData = {
  JANUARY: 'january',
  FEBRUARY: 'february',
  MARCH: 'march',
  APRIL: 'april',
  MAY: 'may',
  JUNE: 'june',
  JULY: 'july',
  AUGUST: 'august',
  SEPTEMBER: 'september',
  OCTOBER: 'october',
  NOVEMBER: 'november',
  DECEMBER: 'december',
};

export function mergeArrays(a, b) {
  const result = JSON.parse(JSON.stringify(a));
  const checkObj = b?.slice();
  checkObj.forEach((objB) => {
    let index = result.findIndex((objA) => {
      return objA.label?.toLowerCase() === objB.label?.toLowerCase();
    });
    if (index !== -1) {
      result[index].value = objB.value;
    } else {
      result.push(objB);
    }
  });
  return result;
}

export const getTabValue = (id) => {
  switch (id) {
    case 1:
      return ViewTypes.MONTHLY;
    case 2:
      return ViewTypes.YEARLY;
    case 0:
    default:
      return ViewTypes.WEEKLY;
  }
};

export const translateDateValue = (val) => {
  const dateNow = val ? moment(new Date(val)) : moment(new Date());
  const month = dateNow.format('MMMM');
  const year = dateNow.format('YYYY');
  return `${month} ${year}`;
};

export function getWeekOptions(t) {
  const currentDate = new Date();
  const dayVal = 24 * 60 * 60 * 1000;
  const fromDate2 = new Date(currentDate.getTime() - 24 * dayVal);
  const toDate2 = new Date(currentDate.getTime() - 18 * dayVal);
  const fromDate1 = new Date(currentDate.getTime() - 18 * dayVal);
  const toDate1 = new Date(currentDate.getTime() - 12 * dayVal);
  const format = i18n.language === 'ar' ? 'MM/DD' : 'DD.MM';
  return [
    {
      label: `${moment(fromDate2).format(format)} - ${moment(toDate2).format(
        format
      )}`,
      value: `${moment(fromDate2).format(format)} - ${moment(toDate2).format(
        format
      )}`,
    },
    {
      label: `${moment(fromDate1).format(format)} - ${moment(toDate1).format(
        format
      )}`,
      value: `${moment(fromDate1).format(format)} - ${moment(toDate1).format(
        format
      )}`,
    },
    {
      label: t('FManager.Selector.Label1'),
      value: t('FManager.Selector.Label1'),
    },
    {
      label: t('FManager.Selector.Label2'),
      value: t('FManager.Selector.Label2'),
    },
  ];
}

function getLastDayOfMonth(month, year) {
  if ([1, 3, 5, 7, 8, 10, 12]?.includes(Number(month))) {
    return '31';
  } else if ([4, 6, 9, 11]?.includes(Number(month))) {
    return '30';
  } else {
    const isLeapYear = moment([Number(year)]).isLeapYear();
    return isLeapYear ? '29' : '28';
  }
}

function getMonthVal(date) {
  const monthToday = moment(new Date()).format('MM');
  const selectedMonth = date ? moment(new Date(date)).format('MM') : monthToday;
  return selectedMonth;
}

function getYearVal(date) {
  const yearToday = moment(new Date()).locale('en').format('YYYY');
  const selectedYear = date
    ? moment(new Date(date)).locale('en').format('YYYY')
    : yearToday;
  return selectedYear;
}

export function getSampleData(type) {
  switch (type) {
    case ViewTypes.MONTHLY:
      return sampleMonthData;
    case ViewTypes.YEARLY:
      return sampleYearData;
    default:
      return sampleWeekData;
  }
}

export const getXAxisValue = (label, dateVal, t) => {
  const lastDay = getLastDayOfMonth(getMonthVal(dateVal), getYearVal(dateVal));
  switch (label?.toLowerCase()) {
    case weekData.WEEK1:
      return '1-7';
    case weekData.WEEK2:
      return '8-14';
    case weekData.WEEK3:
      return '15-21';
    case weekData.WEEK4:
      return `22-${lastDay}`;
    case daysData.SUNDAY:
      return t('FManager.Day1');
    case daysData.MONDAY:
      return t('FManager.Day5');
    case daysData.TUESDAY:
      return t('FManager.Day3');
    case daysData.WEDNESDAY:
      return t('FManager.Day7');
    case daysData.THURSDAY:
      return t('FManager.Day2');
    case daysData.FRIDAY:
      return t('FManager.Day6');
    case daysData.SATURDAY:
      return t('FManager.Day4');
    case monthlyData.JANUARY:
      return '1';
    case monthlyData.FEBRUARY:
      return '2';
    case monthlyData.MARCH:
      return '3';
    case monthlyData.APRIL:
      return '4';
    case monthlyData.MAY:
      return '5';
    case monthlyData.JUNE:
      return '6';
    case monthlyData.JULY:
      return '7';
    case monthlyData.AUGUST:
      return '8';
    case monthlyData.SEPTEMBER:
      return '9';
    case monthlyData.OCTOBER:
      return '10';
    case monthlyData.NOVEMBER:
      return '11';
    case monthlyData.DECEMBER:
      return '12';
    default:
      return label;
  }
};

const frequencyEnum = {
  DAY: 'DAY',
  HOUR: 'HOUR',
  MINUTE: 'MINUTE',
  MONTH: 'MONTH',
  SECOND: 'SECOND',
  WEEK: 'WEEK',
  YEAR: 'YEAR',
};

export const getLastUpdatedDateLabel = (duration, frequency, t) => {
  switch (frequency) {
    case frequencyEnum.DAY:
      return t('LastUpdated.Label4', {
        duration,
      });
    case frequencyEnum.HOUR:
      return t('LastUpdated.Label3', {
        duration,
      });
    case frequencyEnum.MINUTE:
      return t('LastUpdated.Label1', {
        duration,
      });
    case frequencyEnum.MONTH:
      return t('LastUpdated.Label6', {
        duration,
      });
    case frequencyEnum.WEEK:
      return t('LastUpdated.Label5', {
        duration,
      });
    case frequencyEnum.YEAR:
      return t('LastUpdated.Label7', {
        duration,
      });
    case frequencyEnum.SECOND:
      return t('LastUpdated.Label2', {
        duration,
      });
    default:
      return `${duration} ${frequency}`;
  }
};

const TransactionType = {
  CREDIT: 'KSAOB.Credit',
  DEBIT: 'KSAOB.Debit',
};

export const getFormattedDate = (date) => {
  const isArabic = Util.Functions.IsArabic();
  const format = isArabic
    ? Util.Constants.DATE_TIME_DOT_NEW_FORMAT
    : Util.Constants.DATE_TIME_DOT_FORMAT;
  return moment(date, Util.Constants.DATE_TIME_FORMAT).format(format);
};

export const getTransactionData = (transactionData, t) => {
  const isArabic = Util.Functions.IsArabic();
  const format = isArabic
    ? Util.Constants.DATE_DOT_NEW_FORMAT
    : Util.Constants.DATE_DOT_FORMAT;
  const refineDate = (date) => {
    if (!date) {
      return undefined;
    }
    return moment(
      moment(date?.split(' ')?.[0], Util.Constants.DATE_FORMAT)
    ).format(format);
  };
  let data = {
    ...transactionData,
    transactionId: transactionData?.transactionId,
    title: t(transactionData?.transactionType),
    transactionCode: transactionData?.transactionType,
    transactionDate: refineDate(transactionData?.transactionDate),
    amount: transactionData?.amount,
    currency: getCurrencyVal(transactionData?.currency, t),
    secondaryIcon: {
      type: transactionData?.paspId === 'URPAY' ? 'icon' : 'img',
      name:
        transactionData?.paspId !== 'URPAY'
          ? transactionData?.bankLogoUrl
          : 'URPayLogoCircle',
    },
    isCredit:
      transactionData?.creditDebitIndicator?.code?.toLowerCase() ===
      TransactionType?.CREDIT?.toLowerCase(),
  };
  switch (transactionData?.transactionType) {
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.ATM:
      data = {
        ...data,
        avatar: {
          type: 'icon',
          name: 'ATM',
          bgColor: '#FFC162',
        },
      };
      break;
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.ECCOMMERCE:
      data = {
        ...data,
        avatar: {
          type: 'icon',
          name: 'Ecommerce',
          bgColor: '#E8A631',
        },
      };
      break;
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.SAME_BANK_TRANSFER:
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.LOCAL_TRANSFER:
      data = {
        ...data,
        avatar: {
          type: 'icon',
          name: 'LocalTranfer',
          bgColor: '#21A786',
        },
      };
      break;
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.TELLER:
      data = {
        ...data,
        avatar: {
          type: 'icon',
          name: 'Teller',
          bgColor: '#0D9699',
        },
      };
      break;
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.POS:
      data = {
        ...data,
        avatar: {
          type: 'icon',
          name: 'Pos',
          bgColor: '#8433A0',
        },
      };
      break;
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.BILL_PAYMENTS:
      data = {
        ...data,
        avatar: {
          type: 'icon',
          name: 'BillPayments',
          bgColor: '#2097C2',
        },
      };
      break;
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.INTERNATIONAL_TRANSFER:
      data = {
        ...data,
        avatar: {
          type: 'icon',
          name: 'InternationalTransfers',
          bgColor: '#DF6747',
        },
      };
      break;
    default:
      data = {
        ...data,
        avatar: {
          type: 'text',
          name: transactionData?.transactionRequestType,
          bgColor: Util.Functions.GetNameBgColor(
            transactionData?.transactionRequestType
          ),
        },
      };
      break;
  }
  return data;
};

export function getCurrencyVal(val, t) {
  switch (val) {
    case currencies.USD:
      return t('cards.USD');
    case currencies.SAR:
    default:
      return t('general.sar');
  }
}

function getDataObject(data, key) {
  return data?.filter((dat) => dat?.label === key && dat?.value)?.[0];
}

function getBankname(bankData) {
  return Util.Functions.IsArabic()
    ? bankData?.paspNameAr
    : bankData?.paspNameEn;
}

export const getAccountUsedData = (name, num) => {
  let accNum = '';
  if (num && num !== '-') {
    accNum = ` ****${num}`;
  }
  return `${name}${accNum}`;
};

export const getShareData = (
  transactionData,
  transactionDetails,
  userName,
  t
) => {
  if (!transactionDetails || transactionDetails?.length <= 0) {
    return undefined;
  }
  const transactionType = transactionData?.transactionType;
  const dataKeys =
    transactionDetails && Object.keys(transactionDetails?.attributes);
  const refinedData =
    dataKeys && dataKeys?.map((key) => transactionDetails?.attributes?.[key]);

  let data = {
    userName: languageUtil.translate(userName),
    referenceNumber: getDataObject(refinedData, 'transactions.referenceNumber')
      ?.value,
    date: getDataObject(refinedData, 'transactions.date')?.value,
    transactionType: transactionData?.title,
    // getDataObject(refinedData, 'transactions.transactionRequestType')
    // ?.value || '-',
    amount: getDataObject(refinedData, 'transactions.amount')?.value || '0.0',
    fees: getDataObject(refinedData, 'transactions.feesIn')?.value || '0.0',
    vat: getDataObject(refinedData, 'transactions.vatIn')?.value || '0.0',
    total:
      getDataObject(refinedData, 'transactions.valueWithVatAndFee')?.value ||
      '0.0',
    currency: getCurrencyVal(
      getDataObject(refinedData, 'transactions.currency')?.value,
      t
    ),
    vpan: getDataObject(refinedData, 'transactions.vpan')?.value,
    cardNumber: getDataObject(refinedData, 'transactions.cardEndingWith')
      ?.value,
    bankName: getBankname(transactionDetails?.paspDetails),
    type: getDataObject(refinedData, 'transactions.type')?.value,
  };
  const TypeTrans = getDataObject(refinedData, 'transactions.type')?.value;
  switch (transactionType) {
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.POS:
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.ECCOMMERCE:
      data = {
        ...data,
        merchant: getDataObject(refinedData, 'transactions.merchantName')
          ?.value,
      };
      break;
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.INTERNATIONAL_TRANSFER:
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.LOCAL_TRANSFER:
      data = {
        ...data,
        beneficiary:
          TypeTrans === 'Credit'
            ? getDataObject(refinedData, 'transactions.sender')?.value
            : getDataObject(refinedData, 'transactions.receiver')?.value,
      };
      break;
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.BILL_PAYMENTS:
      data = {
        ...data,
        serviceProvider: getDataObject(refinedData, 'transactions.merchantName')
          ?.value,
        receiversReferenceNumber: getDataObject(
          refinedData,
          'transactions.originalReferenceNumber'
        )?.value,
      };
      break;
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.TELLER:
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.ATM:
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.SAME_BANK_TRANSFER:
    default:
      break;
  }
  return data;
};

export const getMerchantSectionData = (type, data) => {
  switch (type) {
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.POS:
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.ECCOMMERCE:
      return {
        label: 'OB.PosTransaction.Label4',
        value: data?.merchant,
      };
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.INTERNATIONAL_TRANSFER:
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.SAME_BANK_TRANSFER:
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.LOCAL_TRANSFER:
      return {
        label: 'OB.BeneTransaction.Label4',
        value: data?.beneficiary,
      };
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.BILL_PAYMENTS:
      return {
        label: 'OB.BillTransaction.Label4',
        value: data?.serviceProvider,
      };
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.TELLER:
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.ATM:
    default:
      return null;
  }
};

export const getShareText = (type, data, t) => {
  const transType =
    data?.transactionType !== '-' ? data?.transactionType : undefined;
  switch (type) {
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.POS:
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.ECCOMMERCE:
      return t('OB.ShareText1.Message', {
        name: data?.userName,
        reference: data?.referenceNumber,
        merchant: data?.merchant,
        transactionType: transType ?? t(type),
        date: data?.date,
        bankName: data?.bankName,
        accountNumber: data?.cardNumber,
        amount: data?.amount,
        currency: data?.currency,
      });
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.LOCAL_TRANSFER:
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.INTERNATIONAL_TRANSFER:
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.SAME_BANK_TRANSFER:
      return t('OB.ShareText2.Message', {
        name: data?.userName,
        reference: data?.referenceNumber,
        beneficiaryName: data?.beneficiary,
        transactionType: transType ?? t(type),
        date: data?.date,
        bankName: data?.bankName,
        accountNumber: data?.cardNumber,
        amount: data?.amount,
        currency: data?.currency,
      });
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.BILL_PAYMENTS:
      return t('OB.ShareText3.Message', {
        name: data?.userName,
        reference: data?.referenceNumber,
        serviceProvider: data?.serviceProvider,
        transactionType: transType ?? t(type),
        date: data?.date,
        bankName: data?.bankName,
        accountNumber: data?.cardNumber,
        amount: data?.amount,
        currency: data?.currency,
      });
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.ATM:
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.TELLER:
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.OTHER:
    default:
      return t('OB.ShareText4.Message', {
        name: data?.userName,
        reference: data?.referenceNumber,
        transactionType: transType ?? t(type),
        date: data?.date,
        bankName: data?.bankName,
        accountNumber: data?.cardNumber,
        amount: data?.amount,
        currency: data?.currency,
      });
  }
};

export const getScreenshotData = (type, title, transaData, merchantData, t) => {
  let screenShotData = [
    {
      label: t('OB.PosTransaction.Label1'),
      value: transaData?.referenceNumber,
    },
    {
      label: merchantData?.label
        ? t(merchantData?.label)
        : t('OB.PosTransaction.Label4'),
      value: merchantData?.value ? merchantData?.value : '-',
    },
    {
      label: t('OB.PosTransaction.Label3'),
      value: title,
    },
    {
      label: t('OB.PosTransaction.Label2'),
      value: transaData?.date,
    },
    {
      label: t('OB.PosTransaction.Label5'),
      value: getAccountUsedData(transaData?.bankName, transaData?.cardNumber),
    },
    {
      label: t('OB.PosTransaction.Label6'),
      value: `${transaData?.total} ${transaData?.currency}`,
    },
  ];
  switch (type) {
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.TELLER:
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.OTHER:
    case Util.Constants.OB_TRANSACTION_REQUEST_TYPES.ATM:
      screenShotData = screenShotData?.filter((data, index) => index !== 1);
      return screenShotData;
    default:
      return screenShotData;
  }
};
