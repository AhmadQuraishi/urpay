import i18n from '../../i18next/i18n';
import {Util} from '../index';
import Constants from '../constants';

export const H2HExternalStateMapping = {
  // If deliveryOption is defined
  undefined_BANK_DEPOSIT: Constants.INTERNATIONAL_TRANSACTION_STATUS.SENT,
  undefined_WILL_CALL: Constants.INTERNATIONAL_TRANSACTION_STATUS.SENT,
  AccountPostingSuccess_BANK_DEPOSIT:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.SENT,
  AccountPostingSuccess_WILL_CALL:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.SENT,
  TransactionProcessed_BANK_DEPOSIT:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.IN_TRANSIT,
  TransactionProcessed_WILL_CALL:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.IN_TRANSIT,
  PaymentReceivedAck_BANK_DEPOSIT:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.PENDING_WITH_PARTNERBANK,
  PaymentReceivedAck_WILL_CALL:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.AVAILABLE,
  PACS002ReconSuccess_BANK_DEPOSIT:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.DELIVERED,
  PACS002ReconSuccess_WILL_CALL:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.RECEIVED,
  Reject_BANK_DEPOSIT:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.REJECTED,
  Reject_WILL_CALL: Constants.INTERNATIONAL_TRANSACTION_STATUS.REJECTED,
  // If deliveryOption is undefined
  undefined_H2H_ACCOUNT_DEPOSIT:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.SENT,
  undefined_H2H_CASH: Constants.INTERNATIONAL_TRANSACTION_STATUS.SENT,
  AccountPostingSuccess_H2H_ACCOUNT_DEPOSIT:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.SENT,
  AccountPostingSuccess_H2H_CASH:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.SENT,
  TransactionProcessed_H2H_ACCOUNT_DEPOSIT:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.IN_TRANSIT,
  TransactionProcessed_H2H_CASH:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.IN_TRANSIT,
  PaymentReceivedAck_H2H_ACCOUNT_DEPOSIT:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.PENDING_WITH_PARTNERBANK,
  PaymentReceivedAck_H2H_CASH:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.AVAILABLE,
  PACS002ReconSuccess_H2H_ACCOUNT_DEPOSIT:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.DELIVERED,
  PACS002ReconSuccess_H2H_CASH:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.RECEIVED,
  Reject_H2H_ACCOUNT_DEPOSIT:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.REJECTED,
  Reject_H2H_CASH: Constants.INTERNATIONAL_TRANSACTION_STATUS.REJECTED,
  // If deliveryOption is DIRECT_TO_ACCT (wallet)
  undefined_DIRECT_TO_ACCT: Constants.INTERNATIONAL_TRANSACTION_STATUS.SENT,
  AccountPostingSuccess_DIRECT_TO_ACCT:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.SENT,
  TransactionProcessed_DIRECT_TO_ACCT:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.IN_TRANSIT,
  PaymentReceivedAck_DIRECT_TO_ACCT:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.PROCESSING,
  PACS002ReconSuccess_DIRECT_TO_ACCT:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.DELIVERED,
  Reject_DIRECT_TO_ACCT:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.REJECTED,
  // If transactionRequestType is used as fallback
  undefined_H2H_WALLET_TRANSFER:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.SENT,
  AccountPostingSuccess_H2H_WALLET_TRANSFER:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.SENT,
  TransactionProcessed_H2H_WALLET_TRANSFER:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.IN_TRANSIT,
  PaymentReceivedAck_H2H_WALLET_TRANSFER:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.PROCESSING,
  PACS002ReconSuccess_H2H_WALLET_TRANSFER:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.DELIVERED,
  Reject_H2H_WALLET_TRANSFER:
  Constants.INTERNATIONAL_TRANSACTION_STATUS.REJECTED,
};

export const WUMapping = {
  ONHOLD_WU_CASH_TRANSFER: Constants.INTERNATIONAL_TRANSACTION_STATUS.REVIEW,
  On_Hold_WU_CASH_TRANSFER: Constants.INTERNATIONAL_TRANSACTION_STATUS.REVIEW,
  TRANSFER_UNAVAILABLE_WU_CASH_TRANSFER: Constants.INTERNATIONAL_TRANSACTION_STATUS.IN_TRANSIT,

  ONHOLD_WU_ACCOUNT_DEPOSIT: Constants.INTERNATIONAL_TRANSACTION_STATUS.REVIEW,
  On_Hold_WU_ACCOUNT_DEPOSIT: Constants.INTERNATIONAL_TRANSACTION_STATUS.REVIEW,
  TRANSFER_UNAVAILABLE_WU_ACCOUNT_DEPOSIT: Constants.INTERNATIONAL_TRANSACTION_STATUS.IN_TRANSIT,

  ONHOLD_WU_WALLET_TRANSFER: Constants.INTERNATIONAL_TRANSACTION_STATUS.REVIEW,
  On_Hold_WU_WALLET_TRANSFER: Constants.INTERNATIONAL_TRANSACTION_STATUS.REVIEW,
  TRANSFER_UNAVAILABLE_WU_WALLET_TRANSFER: Constants.INTERNATIONAL_TRANSACTION_STATUS.IN_TRANSIT,
};


export const TFMapping = {
  On_Hold:  Constants.INTERNATIONAL_TRANSACTION_STATUS.REVIEW,
  PENDING_RELEASE: Constants.INTERNATIONAL_TRANSACTION_STATUS.REVIEW,
};

export const GetTxnType = (type: string, subTitle: boolean) => {
  switch (type) {
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET:
      return i18n.t('general.transactionRequestType.PAY_WALLET');
    case Constants.TRANSACTION_REQUEST_TYPES.COUT_HOI:
      return i18n.t('general.transactionRequestType.COUT_HOI');
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE:
      return i18n.t('general.transactionRequestType.PAY_MOBILE');
    case Constants.TRANSACTION_REQUEST_TYPES.PYRL_BANK:
      return i18n.t('TransType.IncomingTransfer');
    case Constants.TRANSACTION_REQUEST_TYPES.PYRL_SARIE:
      return i18n.t('TransType.IncomingTransfer');
    case Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER:
      return i18n.t('general.transactionRequestType.CIN_CARD_MASTER');
    case Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA:
      return i18n.t('general.transactionRequestType.CIN_CARD_VISA');
    case Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA:
      return i18n.t('general.transactionRequestType.CIN_CARD_MADA');
    case Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY:
      return i18n.t('general.transactionRequestType.CIN_APPLEPAY');
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_DYNAMIC_QR:
      return i18n.t('general.transactionRequestType.PAY_DYNAMIC_QR');
    case Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY:
      return i18n.t('general.transactionRequestType.CIN_LOYALTY');
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_STATIC_QR:
      return i18n.t('general.transactionRequestType.PAY_STATIC_QR');
    case Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY:
      return i18n.t('general.transactionRequestType.SEND_MONEY');
    case Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST:
      return i18n.t('general.transactionRequestType.CONSUMER_MONEY_REQUEST');
    case Constants.TRANSACTION_REQUEST_TYPES.SOCIAL_EXPENSE:
      return i18n.t('general.transactionRequestType.SOCIAL_EXPENSE');
    case Constants.TRANSACTION_REQUEST_TYPES.SOCIAL_EXPENSES_GIFT:
      return i18n.t('general.transactionRequestType.SOCIAL_EXPENSES_GIFT');
    case Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_PAYMENT_REQUEST:
      return i18n.t('general.transactionRequestType.MERCHANT_PAYMENT_REQUEST');
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR:
      return i18n.t('general.transactionRequestType.PAY_MERCHANT_QR');
    case Constants.TRANSACTION_REQUEST_TYPES.CIN_SARIE:
      return i18n.t('general.transactionRequestType.CIN_SARIE');
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM:
      return i18n.t('general.transactionRequestType.PAY_MONEY_GRAM');
    case Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER:
      return i18n.t('TransType.OutgoingTransfer');
    case Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT:
    case Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER:
    case Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER:
      return i18n.t('general.transactionRequestType.PAY_WESTERN_UNION');
    case Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_REFUND:
      return i18n.t('general.transactionRequestType.MERCHANT_REFUND');
    case Constants.TRANSACTION_REQUEST_TYPES.DEFAULT_CARD_ISSUANCE:
      return i18n.t('general.transactionRequestType.DEFAULT_CARD_ISSUANCE');
    case Constants.TRANSACTION_REQUEST_TYPES.PLATINUM_CARD_ISSUANCE:
      return i18n.t('general.transactionRequestType.PLATINUM_CARD_ISSUANCE');
    case Constants.TRANSACTION_REQUEST_TYPES.CLASSIC_CARD_ISSUANCE:
      return i18n.t('general.transactionRequestType.CLASSIC_CARD_ISSUANCE');
    case Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_PAYOUT:
      return i18n.t('general.transactionRequestType.MERCHANT_PAYOUT');
    case Constants.TRANSACTION_REQUEST_TYPES.CARD_UNLOAD:
      return i18n.t('general.transactionRequestType.CARD_UNLOAD');
    case Constants.TRANSACTION_REQUEST_TYPES.CARD_LOADING:
      return i18n.t('general.transactionRequestType.CARD_LOADING');
    case Constants.TRANSACTION_REQUEST_TYPES.CARD_ISSUE_ACCOUNT_FEES:
      return i18n.t('general.transactionRequestType.CARD_ISSUE_ACCOUNT_FEES');
    case Constants.TRANSACTION_REQUEST_TYPES.PLATINUM_DIGITAL_CARD_ISSUANCE:
      return i18n.t(
        'general.transactionRequestType.PLATINUM_DIGITAL_CARD_ISSUANCE',
      );
    case Constants.TRANSACTION_REQUEST_TYPES
      .ALAHLI_PLATINUM_VISA_DIGITAL_CARD_ISSUANCE:
      return i18n.t(
        'general.transactionRequestType.ALAHLI_PLATINUM_VISA_DIGITAL_CARD_ISSUANCE',
      );
    case Constants.TRANSACTION_REQUEST_TYPES.PLATINUM_PHYSICAL_CARD_ISSUANCE:
      return i18n.t(
        'general.transactionRequestType.PLATINUM_PHYSICAL_CARD_ISSUANCE',
      );
    case Constants.TRANSACTION_REQUEST_TYPES.CARD_ANNUAL_FEES:
      return i18n.t('general.transactionRequestType.CARD_ANNUAL_FEES');
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_POS_CLEARANCE:
      return i18n.t('general.transactionRequestType.PAY_CARD_POS_CLEARANCE');
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_CLEARANCE:
      return i18n.t('general.transactionRequestType.PAY_CARD_ATM_CLEARANCE');
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_REVERSAL_CLEARANCE:
      return i18n.t(
        'general.transactionRequestType.PAY_CARD_REVERSAL_CLEARANCE',
      );
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ECOM_CLEARANCE:
      return i18n.t('general.transactionRequestType.PAY_CARD_ECOM_CLEARANCE');
    case Constants.TRANSACTION_REQUEST_TYPES.CARD_REPLACEMENT_FEES:
      return i18n.t('general.transactionRequestType.CARD_REPLACEMENT_FEES');
    /*case Constants.TRANSACTION_REQUEST_TYPES.CARD_FALSE_CLAIM_FEES:
      return i18n.t('general.transactionRequestType.CARD_FALSE_CLAIM_FEES');*/
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_POS:
      return i18n.t('general.transactionRequestType.PAY_CARD_POS');
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM:
      return i18n.t('general.transactionRequestType.PAY_CARD_ATM');
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_PARTIAL_REVERSAL:
      return i18n.t('general.transactionRequestType.PAY_CARD_PARTIAL_REVERSAL');
    case Constants.TRANSACTION_REQUEST_TYPES
      .PAY_CARD_PARTIAL_REVERSAL_CLEARANCE:
      return i18n.t(
        'general.transactionRequestType.PAY_CARD_PARTIAL_REVERSAL_CLEARANCE',
      );
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_REFUND:
      return i18n.t('general.transactionRequestType.PAY_CARD_REFUND');
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_REFUND_CLEARANCE:
      return i18n.t('general.transactionRequestType.PAY_CARD_REFUND_CLEARANCE');
    case Constants.TRANSACTION_REQUEST_TYPES.CHARGE_BACK:
      return i18n.t('general.transactionRequestType.CHARGE_BACK');
    case Constants.TRANSACTION_REQUEST_TYPES.CHARGE_BACK_REVERSAL:
      return i18n.t('general.transactionRequestType.CHARGE_BACK_REVERSAL');
    case Constants.TRANSACTION_REQUEST_TYPES.REPRESENTEMENT:
      return i18n.t('general.transactionRequestType.REPRESENTEMENT');
    case Constants.TRANSACTION_REQUEST_TYPES.CARD_LOAD:
      return i18n.t('general.transactionRequestType.CARD_LOAD');
    case Constants.TRANSACTION_REQUEST_TYPES.CARD_FEES:
      return i18n.t('general.transactionRequestType.CARD_BENEFITS');
    case Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE:
      return i18n.t('general.transactionRequestType.COUT_SARIE');
    case Constants.TRANSACTION_REQUEST_TYPES.REVERSE_CARD_LOADING:
      return i18n.t('general.transactionRequestType.REVERSE_CARD_LOADING');
    case Constants.TRANSACTION_REQUEST_TYPES.REVERSE_CARD_FEES:
      return i18n.t('general.transactionRequestType.REVERSE_CARD_FEES');
    case Constants.TRANSACTION_REQUEST_TYPES.CARD_OVERDUES:
      return i18n.t('general.transactionRequestType.CARD_OVERDUES');
    case Constants.TRANSACTION_REQUEST_TYPES.MARKETPLACE_PAY:
      return i18n.t('general.transactionRequestType.MARKETPLACE_PAY');
    case Constants.TRANSACTION_REQUEST_TYPES.BKF_TRANSFER:
      return i18n.t('general.transactionRequestType.BKF_TRANSFER');
    case Constants.TRANSACTION_REQUEST_TYPES.PREORDERING:
      return i18n.t('general.transactionRequestType.PREORDERING');
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM_REVERSAL:
      return i18n.t('general.transactionRequestType.PAY_MONEY_GRAM_REVERSAL');
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM_AUTO_REVERSAL:
      return i18n.t(
        'general.transactionRequestType.PAY_MONEY_GRAM_AUTO_REVERSAL',
      );
    case Constants.TRANSACTION_REQUEST_TYPES.WALLET_CASHBACK:
      return i18n.t('general.transactionRequestType.WALLET_CASHBACK');
    case Constants.TRANSACTION_REQUEST_TYPES.CARD_CASHBACK:
      return i18n.t('general.transactionRequestType.CARD_CASHBACK');
    case Constants.TRANSACTION_REQUEST_TYPES.WALLET_CASHBACK_REFUND:
      return i18n.t('general.transactionRequestType.WALLET_CASHBACK_REFUND');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_ONUS:
      return i18n.t('general.transactionRequestType.PAY_CARD_ATM_ONUS');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_VISA:
      return i18n.t('general.transactionRequestType.PAY_CARD_ATM_VISA');
    case Constants.TRANSACTION_REQUEST_TYPES.COUT_SELA:
      return i18n.t('general.transactionRequestType.COUT_SELA');
    // Mapping Transaction status of the international remittance
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.AVAIL:
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.AVAILABLE:
      return i18n.t('IntStatus.Available4Pickup');
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.CANCL:
      return i18n.t('beneficiaries.transactionStatus.CANCL');
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.RECVD:
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.RECEIVED:
      return i18n.t('IntStatus.PickedUp');
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.REFND:
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.REFUNDED:
      return i18n.t('IntStatus.Refunded');
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.REVIEW:
      return i18n.t('general.transactionRequestType.UnderReview');
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.CANCELLED:
      return i18n.t('Canceled.Status');
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.AFR:
      return i18n.t('beneficiaries.transactionStatus.AFR');
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.UNCOMMITED:
      return i18n.t('beneficiaries.transactionStatus.UNCOMMITED');
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.PRCSS:
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.PROCESSING:
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.PENDING_WITH_PARTNERBANK:
      return i18n.t('IntStatus.Pending');
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.IN_TRANSIT:
      return i18n.t('IntStatus.OnItsWay');
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.DELIVERED:
      return i18n.t('IntStatus.Delivered');
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.REJECTED:
      return i18n.t('IntStatus.Rejected');
    case Constants.TRANSACTION_REQUEST_TYPES.REFUND_SARIE:
      return i18n.t('general.transactionRequestType.REFUND_SARIE');
    case Constants.TRANSACTION_REQUEST_TYPES.COUT_REFUND_SARIE:
      return i18n.t('general.transactionRequestType.COUT_REFUND_SARIE');
    case Constants.TRANSACTION_REQUEST_TYPES.LOCAL_ACCOUNT:
      return i18n.t('general.transactionRequestType.COUT_REFUND_SARIE');
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_VISA:
      return i18n.t('general.transactionRequestType.PAY_CARD_ATM_VISA');
    case Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_ONUS:
      return i18n.t('general.transactionRequestType.PAY_CARD_ATM_ONUS');
    case Constants.TRANSACTION_REQUEST_TYPES.VISA_ATM_BALANCE_INQUIRY:
      return i18n.t('general.transactionRequestType.VISA_ATM_BALANCE_INQUIRY');
    case Constants.TRANSACTION_REQUEST_TYPES.ARB_ATM_BALANCE_INQUIRY:
      return i18n.t('general.transactionRequestType.ARB_ATM_BALANCE_INQUIRY');

    case Constants.TRANSACTION_REQUEST_TYPES.BANK_TOPUP:
      return i18n.t('general.transactionRequestType.BANK_TOPUP');
    case Constants.TRANSACTION_REQUEST_TYPES.CARD_CREDIT_BACK:
      return i18n.t('general.transactionRequestType.CARD_CREDIT_BACK');
    case Constants.TRANSACTION_REQUEST_TYPES.BKF_TRANSFER_LIGHT:
      return i18n.t('general.transactionRequestType.BKF_TRANSFER_LIGHT');

    case Constants.TRANSACTION_REQUEST_TYPES.PREORDERING_REVERSAL:
      return i18n.t('general.transactionRequestType.PREORDERING_REVERSAL');
    case Constants.TRANSACTION_REQUEST_TYPES.REVERSE_CARD_REPLACEMENT_FEES:
      return i18n.t(
        'general.transactionRequestType.REVERSE_CARD_REPLACEMENT_FEES',
      );
    case Constants.TRANSACTION_REQUEST_TYPES.VIBAN_TOP_UP_REVERSAL:
      return i18n.t('general.transactionRequestType.VIBAN_TOP_UP_REVERSAL');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_EDIYA_REFUND:
      return i18n.t('general.transactionRequestType.COUT_EDIYA_REFUND');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_EDIYA:
      return i18n.t('general.transactionRequestType.COUT_EDIYA');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.URPAY_EDIYA:
      return i18n.t('general.transactionRequestType.URPAY_EDIYA');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.RANDOM_CIN_EDIYA:
      return i18n.t('general.transactionRequestType.RANDOM_CIN_EDIYA');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.FIXED_CIN_EDIYA:
      return i18n.t('general.transactionRequestType.FIXED_CIN_EDIYA');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SAWA_RECHARGE:
      return i18n.t('general.transactionRequestType.SAWA_RECHARGE');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MOTOR_INSURNACE_TBL:
      return i18n.t('TransSource.Takaful');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SAWA_RECHARGE_REFUND:
      return i18n.t('general.transactionRequestType.SAWA_RECHARGE_REFUND');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.EXPENSE_SHARING_MONEY_REQUEST:
      return i18n.t(
        'general.transactionRequestType.EXPENSE_SHARING_MONEY_REQUEST',
      );
    case Util.Constants.TRANSACTION_REQUEST_TYPES.FAMILY_MONEY_REQUEST:
      return i18n.t('general.transactionRequestType.FAMILY_MONEY_REQUEST');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.FAMILY_TOPUP:
      return i18n.t('general.transactionRequestType.FAMILY_TOPUP');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SADAD_PAYMENT:
      return i18n.t('general.transactionRequestType.SADAD_PAYMENT');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SADAD_PAYMENT:
      return i18n.t('general.transactionRequestType.SADAD_BILL_PAYMENT');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.FAMILY_AUTO_TOPUP:
      return i18n.t('general.transactionRequestType.FAMILY_AUTO_TOPUP');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.ECOMMERCE_PAY:
      return i18n.t('general.transactionRequestType.ECOMMERCE_PAY');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PSP_ECOMMERCE_PAY:
      return i18n.t('general.transactionRequestType.PSP_ECOMMERCE_PAY');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SADAD_MOI_PAYMENT:
      return i18n.t('general.transactionRequestType.SADAD_MOI_PAYMENT');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_ACCOUNT_DEPOSIT:
      return i18n.t('general.transactionRequestType.H2H_ACCOUNT_DEPOSIT');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_CASH:
      return i18n.t('general.transactionRequestType.H2H_CASH');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_WALLET_TRANSFER:
      return i18n.t('general.transactionRequestType.H2H_WALLET_TRANSFER');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.FAMILY_MISSION_REWARD:
      return i18n.t('general.transactionRequestType.FAMILY_MISSION_REWARD');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.DONATION_SADAKA:
      return i18n.t('general.transactionRequestType.DONATION_SADAKA');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.DONATION_ZAKAT:
      return i18n.t('general.transactionRequestType.DONATION_ZAKAT');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.NGO_FOOD_PICKUP:
      return i18n.t('general.transactionRequestType.NGO_FOOD_PICKUP');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_GIFT_REQUEST:
      return i18n.t('TransType.WalletDebit');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_GIFT_REQUEST:
      return i18n.t('TransType.WalletCredit');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_GIFT_REQUEST_REFUND:
      return i18n.t('TransType.ReversedTransaction');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_MADA_REFUND:
      return i18n.t('general.transactionRequestType.PAY_CARD_ATM_MADA_REFUND');
    case Util.Constants.TRANSACTION_REQUEST_TYPES
      .MADA_PAY_CARD_REFUND_CLEARANCE:
      return i18n.t(
        'general.transactionRequestType.MADA_PAY_CARD_REFUND_CLEARANCE',
      );
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ATM_REFUND_MADA:
      return i18n.t('general.transactionRequestType.MADA_ATM_REFUND_MADA');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_POS_REFUND_MADA:
      return i18n.t('general.transactionRequestType.MADA_POS_REFUND_MADA');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_ECOM_REFUND_MADA:
      return i18n.t('general.transactionRequestType.MADA_ECOM_REFUND_MADA');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PHYSICAL_CARD_ISSUANCE:
      return i18n.t(
        'general.transactionRequestType.MADA_PHYSICAL_CARD_ISSUANCE',
      );
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_CARD_REPLACEMENT_FEES:
      return i18n.t(
        'general.transactionRequestType.MADA_CARD_REPLACEMENT_FEES',
      );
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_CARD_ANNUAL_FEES:
      return i18n.t('general.transactionRequestType.MADA_CARD_ANNUAL_FEES');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_DIGITAL_CARD_ISSUANCE:
      return i18n.t(
        'general.transactionRequestType.MADA_DIGITAL_CARD_ISSUANCE',
      );
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_ORIGINAL_CREDIT_TRANSACTION:
      return i18n.t(
        'general.transactionRequestType.CARD_ORIGINAL_CREDIT_TRANSACTION',
      );
    case Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_ORIGINAL_CREDIT_TRANSACTION_REFUND:
      return i18n.t(
        'general.transactionRequestType.CARD_ORIGINAL_CREDIT_TRANSACTION_REFUND',
      );
    case Constants.INTERNATIONAL_TRANSACTION_STATUS.SENT:
      return i18n.t('Sent.Status');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.ALAHLI_PLATINUM_VISA_PRINT_PHYSICAL_CARD:
      return i18n.t('ALAHLI_PLATINUM_VISA_PRINT_PHYSICAL_CARD');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.PLATINUM_VISA_PRINT_PHYSICAL_CARD:
      return i18n.t('PLATINUM_VISA_PRINT_PHYSICAL_CARD');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SIGNATURE_PRINT_PHYSICAL_CARD:
      return i18n.t('SIGNATURE_PRINT_PHYSICAL_CARD');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.MADA_PRINT_PHYSICAL_CARD:
      return i18n.t('MADA_PRINT_PHYSICAL_CARD');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.ESIM:
      return i18n.t('Esim.AccountOrd.Title2');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.ESIM_TOPUP:
      return i18n.t('ESimTopUp.Transaction');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.SIGNATURE_PREMIUM_FEES:
      return i18n.t('SIGNATURE_PREMIUM_FEES');
    case Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_ACCOUNT_DEPOSIT:
    case Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH:
      return i18n.t('general.transactionRequestType.RIA_CASH');
      case Util.Constants.TRANSACTION_REQUEST_TYPES.GLOBAL_WALLET_TRANSFER:
      return i18n.t('GLOBAL_WALLET_TRANSFER');
    default:
      if (subTitle === true) {
        return i18n.exists(`general.transactionRequestType.${type}_subtitle`)
          ? i18n.t(`general.transactionRequestType.${type}_subtitle`)
          : type;
      } else {
        return i18n.exists(`general.transactionRequestType.${type}`)
          ? i18n.t(`general.transactionRequestType.${type}`)
          : type;
      }
  }
};
