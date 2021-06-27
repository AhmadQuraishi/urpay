// @flow
import * as Yup from 'yup';
import {Util} from './index';
import i18n from '../i18next/i18n';

class FormsValidations {
  constructor() {}

  mobileValidation: any = Yup.string()
    .required(i18n.t('general.messages.1'))
    .test('format', i18n.t('general.messages.14'), (value) => {
      return Util.Functions.ValidateMobile(value);
    });

  login: any = Yup.object().shape({
    mobile: this.mobileValidation,
    // id: Yup.string().required('Please enter').test('format', 'Please Enter a valid id', (value) => {
    //     const result = Util.Functions.ValidateSaudiID(value);
    //     return result !== -1;
    // }),
  });

  enterAmount: any = (txnType) => {
    switch (txnType) {
      case Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_DYNAMIC_QR:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_STATIC_QR:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE:
        return Yup.object().shape({
          purposeOfTransfer: Yup.string().required(
            i18n.t('general.messages.1'),
          ),
        });
      default:
        return null;
    }
  };

  registration: any = Yup.object().shape({
    id: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test('format', i18n.t('general.messages.15'), (value) => {
        const result = Util.Functions.ValidateSaudiID(value);
        return result !== -1;
      }),
    mobile: this.mobileValidation,
  });

  KYC: any = Yup.object().shape({
    email: Yup.string()
      .email(i18n.t('general.messages.16'))
      .required(i18n.t('general.messages.1')),
    incomeRange: Yup.string().required(i18n.t('general.messages.1')),
    jobCategory: Yup.string().required(i18n.t('general.messages.1')),
  });

  yakeen: any = Yup.object().shape({
    date: Yup.string().required(i18n.t('general.messages.1')),
  });

  addCard: any = Yup.object().shape({
    cardHolderName: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test('format', ' should only be in alphabetic', (value) => {
        const check = new RegExp(/^[a-zA-Z\s]*$/);
        const isValidFormat = check.test(value);
        return isValidFormat;
      }),
    cardNumber: Yup.string()
      .min(16, i18n.t('general.messages.21'))
      .max(16)
      .required(i18n.t('general.messages.1')),
    expiry: Yup.string()
      .test('format', i18n.t('general.messages.17'), (value) => {
        const currentYear = new Date().getFullYear().toString().substr(-2);
        const checkNumber = new RegExp('^[0-9]{2}/*[0-9]{2}$', 'g');
        const isValidFormat = checkNumber.test(value);
        if (isValidFormat === false) {
          return false;
        }
        const [month, year] = value.split('/');
        if (
          parseInt(month) > 12 ||
          month < 1 ||
          parseInt(year) < parseInt(currentYear)
        ) {
          return false;
        }
        return true;
      })
      .required(i18n.t('general.messages.1')),
    cvv: Yup.string()
      .min(3, i18n.t('general.messages.18'))
      .max(3, i18n.t('general.messages.18'))
      .required(i18n.t('general.messages.1')),
  });

  localURPay: any = Yup.object().shape({
    mobile: this.mobileValidation,
  });

  //todo validate iban
  walletToBank: any = Yup.object().shape({
    bankCode: Yup.string().required(i18n.t('general.messages.1')),
    iban: Yup.string().test(
      'match',
      i18n.t('beneficiaries.messages.4'),
      function (value) {
        return Util.Functions.ValidIBAN(value);
      },
    ),
    fullName: Yup.string().required(i18n.t('general.messages.1')),
    relationship: Yup.string().required(i18n.t('general.messages.1')),
    nickname: Yup.string().test(
      'match',
      i18n.t('general.messages.1'),
      function (value) {
        if (this.parent.isSaved === 'true') {
          return value !== undefined;
        } else {
          return true;
        }
      },
    ),
  });

  requestMoney: any = Yup.object().shape({
    comment: Yup.string().required(i18n.t('general.messages.1')),
  });

  internationalTransfer: any = Yup.object().shape({
    country: Yup.string().required('Please enter'),
  });
  dispute: any = Yup.object().shape({
    reasonForDispute: Yup.string().required('Please Choose a Reason'),
    disputeDescription: Yup.string().required('Please enter a Description'),
  });
}

module.exports = FormsValidations;
