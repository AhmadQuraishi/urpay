// @flow
import * as Yup from 'yup';
import {Util} from './index';
import i18n from '../i18next/i18n';


class FormsValidations {

    constructor() {
    }

    mobileValidation: any = Yup.string().required(i18n.t('general.messages.1')).test('format', i18n.t('general.messages.14'), (value) => {
        return Util.Functions.ValidateMobile(value);
    });

    login: any = Yup.object().shape({
        mobile: this.mobileValidation,
        // id: Yup.string().required('Please enter').test('format', 'Please Enter a valid id', (value) => {
        //     const result = Util.Functions.ValidateSaudiID(value);
        //     return result !== -1;
        // }),
    });

    enterAmount = (txnType) => {
        switch (txnType) {
            case Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY:
            case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET:
            case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_DYNAMIC_QR:
            case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_STATIC_QR:
            case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE:
                return (
                    Yup.object().shape({
                        purposeOfTransfer: Yup.string().required(i18n.t('general.messages.1')),
                    })
                );
            default:
                return (null);
        }
    };

    registration: any = Yup.object().shape({
        id: Yup.string().required(i18n.t('general.messages.1')).test('format', i18n.t('general.messages.15'), (value) => {
            const result = Util.Functions.ValidateSaudiID(value);
            return result !== -1;
        }),
        mobile: this.mobileValidation,
    });

    KYC: any = Yup.object().shape({
        email: Yup.string().email(i18n.t('general.messages.16')).required(i18n.t('general.messages.1')),
        incomeRange: Yup.string().required(i18n.t('general.messages.1')),
        jobCategory: Yup.string().required(i18n.t('general.messages.1')),
    });

    yakeen: any = Yup.object().shape({
        date: Yup.string().required(i18n.t('general.messages.1')),
    });

    addCard: any = Yup.object().shape({
        cardHolderName: Yup.string().required(i18n.t('general.messages.1')),
        cardNumber: Yup.string().min(13, i18n.t('general.messages.21')).max(16).required(i18n.t('general.messages.1')),
        expiry: Yup.string().test('format', i18n.t('general.messages.17'), (value) => {
            const currentYear = new Date().getFullYear().toString().substr(-2);
            const checkNumber = new RegExp('^[0-9]{2}\/*[0-9]{2}$', 'g');
            const isValidFormat = checkNumber.test(value);
            if (isValidFormat === false) {
                return false;
            }
            const [month, year] = value.split('/');
            if (parseInt(month) > 12 || (month < 1) || parseInt(year) < parseInt(currentYear)) {
                return false;
            }
            return true;
        }).required(i18n.t('general.messages.1')),
        cvv: Yup.string().min(3, i18n.t('general.messages.18')).max(4, i18n.t('general.messages.18')).required(i18n.t('general.messages.1')),
    });

    localURPay: any = Yup.object().shape({
        mobile: this.mobileValidation,


    });

    //todo validate iban
    walletToBank = Yup.object().shape({
        bankCode: Yup.string().required(i18n.t('general.messages.1')+" "+i18n.t("general.messages.23",{limit:50})).max(50),
        iban: Yup.string().test('match', i18n.t('beneficiaries.messages.4')+" "+i18n.t("general.messages.23",{limit:50}), function (value) {
            return Util.Functions.ValidIBAN(value);
        }).max(50),
        fullName: Yup.string().required(i18n.t('general.messages.1')+" "+i18n.t("general.messages.23",{limit:50})).max(50),
        relationship: Yup.string().required(i18n.t('general.messages.1')+" "+i18n.t("general.messages.23",{limit:50})).max(50),
        nickname: Yup.string().test('match', i18n.t('general.messages.1')+" "+i18n.t("general.messages.23",{limit:15}), function (value) {
            if (this.parent.isSaved === 'true') {
                return value !== undefined;
            } else {
                return true;
            }
        }).max(15),
    });

    requestMoney: any = Yup.object().shape({
        comment: Yup.string().required(i18n.t('general.messages.1')+" "+i18n.t("general.messages.23",{limit:50})).max(50),
    });


}

module.exports = FormsValidations;
