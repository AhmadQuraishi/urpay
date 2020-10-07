// @flow
import {Dimensions, Platform, PixelRatio} from 'react-native';
import CryptoJS from "react-native-crypto-js";
import API from "../API";
import AsyncStorage from "@react-native-community/async-storage";
import Keychain from "react-native-keychain";
import Variables from "../variables";


function FontSize(size: number) {
    const {
        width: SCREEN_WIDTH,
        height: SCREEN_HEIGHT,
    } = Dimensions.get('window');

// based on iphone 5s's scale
    const scale = SCREEN_WIDTH / 320;

    const newSize = size * scale;
    if (Platform.OS === 'ios') {
        return Math.round(PixelRatio.roundToNearestPixel(newSize))
    } else {
        return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 0
    }
}


function HexToRgb(hex) {
    // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
    var shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, function (m, r, g, b) {
        return r + r + g + g + b + b;
    });

    var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}` : null;
}

function MoneyFormat(amount: number, decimalCount: number = 2, decimal: string = ".", thousands: string = ",") {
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


function GetIDType(ID: string): "1" | "2" {
    if (ID.substring(0, 1) === "2") {
        return '2';
    } else {
        return '1'
    }
}

function LoginProcess(mobile: string, passcode: string): * {
    return new Promise(async (resolve, reject) => {
        try {
            const response = await API.API_Calls.Login(mobile, passcode);
            const walletDts = await API.API_Calls.GetWalletDts(mobile, null, 'full');

            const userName = walletDts.firstName ? walletDts.firstName : "Hello There!";
            const img = walletDts.profImage ? walletDts.profImage : "";
            await Promise.all([
                AsyncStorage.setItem('mobile', mobile),
                AsyncStorage.setItem('name', userName),
                AsyncStorage.setItem('img', img),
            ])
            resolve(walletDts);
        } catch (e) {
            reject(e);
        }
    })
}

async function EnabledBio(username, password) {
    await Keychain.setGenericPassword(username, password, {
        accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY,
        accessible: Keychain.ACCESSIBLE.ALWAYS_THIS_DEVICE_ONLY
    });
    return Promise.resolve();
}

async function ResetBio() {
    await Keychain.resetGenericPassword();
    return Promise.resolve()
}

function GeneratePaymentPayload(amt, trackId, responseURL, errorURL) {
    const payload = JSON.stringify([{
        "amt": MoneyFormat(amt).toString(),
        "action": "1",
        "password": Variables.PAYMENT_GW_PASS,
        "id": Variables.PAYMENT_GW_TRNS_ID,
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
    const key = CryptoJS.enc.Utf8.parse(Variables.PAYMENT_GW_KEY);
    const iv = CryptoJS.enc.Utf8.parse(Variables.PAYMENT_GW_IV);
    let encrypted = CryptoJS.AES.encrypt(payload, key, {iv: iv});
    // console.log(encrypted);
    encrypted = CryptoJS.enc.Hex.stringify(encrypted.ciphertext);
    console.log(encrypted);
    return encrypted;
}

module.exports.Util = {
    FontSize,
    HexToRgb,
    MoneyFormat,
    GetIDType,
    LoginProcess,
    EnabledBio,
    ResetBio,
    GeneratePaymentPayload
}
