// @flow

import {Dimensions, PixelRatio, Platform, Alert as ReactAlert} from "react-native";
import Keychain from "react-native-keychain";
import CryptoJS from "react-native-crypto-js";
import {sha256} from "react-native-sha256";
import Constants from './constants';

class Functions {
    constructor() {
    }

    FontSize(size: number) {
        const {
            width: SCREEN_WIDTH,
            height: SCREEN_HEIGHT,
        } = Dimensions.get('window');

// based on iphone 5s's scale
        const scale = SCREEN_WIDTH / 400;

        const newSize = (size + 10) * scale;
        if (Platform.OS === 'ios') {
            return Math.round(PixelRatio.roundToNearestPixel(newSize))
        } else {
            return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 0
        }
    }

    GetDeviceDimensions(): any {
        const width = Dimensions.get('window').width;
        const height = Dimensions.get('window').height;
        return ({width, height});
    }

    HexToRgb(hex: string): string {
        // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
        var shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
        hex = hex.replace(shorthandRegex, function (m, r, g, b) {
            return r + r + g + g + b + b;
        });

        var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}` : null;
    }

    MoneyFormat(amount: number, decimalCount: number = 2, decimal: string = ".", thousands: string = ","): string {
        try {
            decimalCount = Math.abs(decimalCount);
            decimalCount = isNaN(decimalCount) ? 2 : decimalCount;

            const negativeSign = amount < 0 ? "-" : "";

            let i = parseInt(amount = Math.abs(Number(amount) || 0).toFixed(decimalCount)).toString();
            let j = (i.length > 3) ? i.length % 3 : 0;

            return negativeSign + (j ? i.substr(0, j) + thousands : '') + i.substr(j).replace(/(\d{3})(?=\d)/g, "$1" + thousands) + (decimalCount ? decimal + Math.abs(amount - i).toFixed(decimalCount).slice(2) : "");
        } catch (e) {
            return false
        }
    };


    GetIDType(ID: string): any {
        if (ID.substring(0, 1) === "2") {
            return Constants.IQAMA_ID_TYPE;
        } else {
            return Constants.NATIONAL_ID_TYPE;
        }
    }


    async BioAuthentication(options: any): any {
        const cred = await Keychain.getGenericPassword(options);
        return Promise.resolve(cred);
    }

    GetValue(value: string): string {
        if (value) {
            return value;
        } else {
            return "";
        }
    }

    /**
     * Check if the device is supporting any of biometric authentications
     * @returns {Promise<boolean>}
     * @constructor
     */
    async IsDeviceSupportBio(): boolean {
        const result = await getSupportedBiometryType();
        const supportedList = [Keychain.BIOMETRY_TYPE.FINGERPRINT, Keychain.BIOMETRY_TYPE.TOUCH_ID, Keychain.BIOMETRY_TYPE.FACE_ID];
        return supportedList.indexOf(result) > -1;
    }

    /**
     * Store keys and values to use in login using biometric
     * @param username
     * @param password
     * @returns {Promise<unknown>}
     * @constructor
     */
    async EnabledBio(username, password) {
        await Keychain.setGenericPassword(username, password, {
            accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY,
            accessible: Keychain.ACCESSIBLE.ALWAYS_THIS_DEVICE_ONLY
        });
        return Promise.resolve();
    }

    async ResetBio() {
        await Keychain.resetGenericPassword();
        return Promise.resolve()
    }

    GeneratePaymentPayload(amt: number, trackId: string, responseURL?: string, errorURL?: string) {
        const payload = JSON.stringify([{
            "amt": MoneyFormat(amt).toString(),
            "action": "1",
            "password": Util.Constants.PAYMENT_GW_PASS,
            "id": Util.Constants.PAYMENT_GW_TRNS_ID,
            "currencyCode": "682",
            "trackId": trackId.toString(),
            "udf1": "udf1text",
            "udf2": "udf2text",
            "udf3": "udf3text",
            "udf4": "udf4text",
            "udf5": "udf5text",
            "responseURL": "http://34.254.168.73:17080/PGW/Success",
            "errorURL": "http://34.254.168.73:17080/PGW/Fail"
        }]);
        const key = CryptoJS.enc.Utf8.parse(Util.Constants.PAYMENT_GW_KEY);
        const iv = CryptoJS.enc.Utf8.parse(Util.Constants.PAYMENT_GW_IV);
        let encrypted = CryptoJS.AES.encrypt(payload, key, {iv: iv});
        // console.log(encrypted);
        encrypted = CryptoJS.enc.Hex.stringify(encrypted.ciphertext);
        console.log(encrypted);
        return encrypted;
    }

    Logging(text: string, type: 'log' | 'info' | 'error' = 'log') {
        switch (type) {
            case 'log':
                console.log(text);
                break;
            case 'info':
                console.info(text);
                break;
            case 'error':
                console.error(text);
                break;
            default:
                console.log(text);
        }
    }


    HashPassword = (password) => {
        return new Promise((resolve, reject) => {
            sha256(password).then(hash => {
                resolve(hash.toUpperCase());
            }).catch((e) => {
                reject(e);
            })
        });
    };

    /**
     * convert gregorian year to hijri year
     * @param gregorianYear
     * @returns {number}
     */
    GetHijriYearFromGregorian(gregorianYear) {
        return Math.round((gregorianYear - 622) * (33 / 32));
    }

    /**
     * Get months list
     */
    GetMothsList() {
        return (new Array(12).fill(0).map((x, index) => {
            return ({label: ('0' + (index + 1)).slice(-2), value: index + 1})
        }))
    }

    /**
     * Get months list
     */
    GetDaysList() {
        return (new Array(31).fill(0).map((x, index) => {
            return ({label: ('0' + (index + 1)).slice(-2), value: index + 1})
        }))
    }

    /**
     * Get list of year.
     * @param type
     * @param length
     * @returns {Array<{label, value}>}
     */
    GetYearsList(type: 'gregorian' | 'hijri' = 'gregorian', length: number = 100): Array<{ label: string, value: number }> {
        //get current gregorian date
        const gregorian = parseInt((new Date()).getFullYear());

        if (type === 'hijri') {
            //convert gregorian to hijri
            const currentYear = this.GetHijriYearFromGregorian(gregorian);
            return new Array(length).fill(0).map((x, index) => ({
                label: (currentYear - index).toString(),
                value: currentYear - index
            }))
        } else {
            return new Array(length).fill(0).map((x, index) => ({
                label: (gregorian - index).toString(),
                value: gregorian - index
            }))
        }
    }


    Alert(header: string, message: string, id: string | number, successButtText: string, failureButtText: string, action: (id: any, isSuccess: boolean) => void) {
        ReactAlert.alert(header, message, [
            {text: successButtText, onPress: action.bind(this, id, true)},
            {text: failureButtText, onPress: action.bind(this, id, false)}
        ], {cancelable: false})
    };

    /**
     * validate id.
     * 1 - Saudi
     * 2 - Iqama
     * -1 - invalid
     * @param id
     * @returns {number|string}
     * @constructor
     */
    ValidateSaudiID(id: string) {
        if (!id) return -1;
        id = id.trim();
        if (isNaN(parseInt(id))) {
            return -1;
        }
        if (id.length !== 10) {
            return -1;
        }
        var type = id.substr(0, 1);
        if (type !== '2' && type !== '1') {
            return -1;
        }
        var sum = 0;
        for (var i = 0; i < 10; i++) {
            if (i % 2 === 0) {
                var ZFOdd = String('00' + String(Number(id.substr(i, 1)) * 2)).slice(-2);
                sum += Number(ZFOdd.substr(0, 1)) + Number(ZFOdd.substr(1, 1));
            } else {
                sum += Number(id.substr(i, 1));
            }

        }
        return (sum % 10 !== 0) ? -1 : type;
    }
}


module.exports = Functions;
