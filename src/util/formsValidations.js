// @flow
import * as Yup from 'yup';
import {Util} from './index';


class FormsValidations {

    mobileValidation = Yup.string().required('Please enter').test('format', 'Please Enter a valid mobile number', (value) => {
        return Util.Functions.ValidateMobile(value);
    });

    login = Yup.object().shape({
        mobile: this.mobileValidation,
        // id: Yup.string().required('Please enter').test('format', 'Please Enter a valid id', (value) => {
        //     const result = Util.Functions.ValidateSaudiID(value);
        //     return result !== -1;
        // }),
    });

    registration = Yup.object().shape({
        // id: Yup.string().required('Please enter').test('format', 'Please Enter a valid id', (value) => {
        //     const result = Util.Functions.ValidateSaudiID(value);
        //     return result !== -1;
        // }),
        mobile: this.mobileValidation,
    });

    KYC = Yup.object().shape({
        email: Yup.string().email('Please enter a valid email').required('Please enter'),
        incomeRange: Yup.string().required('Please enter'),
        jobCategory: Yup.string().required('Please enter'),
    });

    yakeen = Yup.object().shape({
        date: Yup.string().required('Please enter'),
    });

    addCard = Yup.object().shape({
        cardHolderName: Yup.string().required('Please enter'),
        cardNumber: Yup.string().min(13).max(16).required('Please enter'),
        expiry: Yup.string().test('format', 'Please enter a valid expiry date', (value) => {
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
        }).required('Please enter'),
        cvv: Yup.string().min(3, 'Enter correct cvv').max(4, 'Enter correct cvv').required('Please enter'),
    });

    localURPay = Yup.object().shape({
        mobile: this.mobileValidation,
    });

    //todo validate iban
    walletToBank = Yup.object().shape({
        bankCode: Yup.string().required('Please select'),
        // iban: Yup.string().test('match', 'Please enter a valid iban number', function (value) {
        //     return Util.Functions.ValidIBAN(value);
        // }),
        fullName: Yup.string().required('Please enter'),
        fullName: Yup.string().required('Please enter'),
        nickname: Yup.string().test('match', 'Please enter', function (value) {
            if (this.parent.isSaved === 'true') {
                return value !== undefined;
            } else {
                return true;
            }
        }),
    });

    requestMoney = Yup.object().shape({
        comment: Yup.string().required('Please enter'),
    });


}

module.exports = new FormsValidations();
