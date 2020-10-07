import axios from 'axios';
import {sha256} from 'react-native-sha256';
import {CheckPaymentStatus, CreatePayment, GetWalletDts, TierManage, WalletManage} from "./walletMng";
import {Login_API} from "./authentication";
import ErrorMessage from "./_errorsMessages";
import {CheckIfUserAvailable, GetNafathLink, GetPaymentLink, ProcessNafathLink} from "./alRajhi";


class API {
    API_URL_SIT = 'http://34.246.12.93:15002';
    API_URL_AUTH_SIT = 'http://34.246.12.93:15001';
    OTP_API_URL_SIT = 'http://192.168.202.2:7000';
    AlRajhi_URL = 'https://gwt.alrajhibank.com.sa:9443/api-factory/dev';
    AlRajhi_PAYMENT_URL = 'https://securepayments.alrajhibank.com.sa/pg/payment/hosted.htm';

    _GenerateAPIHeader = (data: { functionID: string, RqUID: string, SCId: string, UserId: string, WalletNum: string }) => {
        return ({
            BuildVersion: "1.2",
            ClientDt: "2020-03-30T12:00:00",
            CustLangPref: "EN",
            DevInfo: {
                DevIP: '',
                DevId: '00000000-0000-0000-7199-b51e5b4ff8dd',
                DevOS: 'IOS',
                DevOSVersion: '12'
            },
            RqMode: "1",
            FuncId: data.functionID || '',
            RqUID: data.RqUID || `PAYC${new Date().getTime()}`,
            SCId: data.SCId || 'PAYC',
            UserId: data.UserId || '',
            WalletNum: data.WalletNum || ''
        });
    };

    _ValidateResponse = ({MsgRsHdr: {Status: {StatusCode, StatusDesc}}}) => {
        if (StatusCode.substring(0, 1) !== 'I') {
            return StatusCode
        } else {
            return null;
        }
    };

    _HashPassword = (password) => {
        return new Promise((resolve, reject) => {
            sha256(password).then(hash => {
                resolve(hash.toUpperCase());
            }).catch((e) => {
                reject(e);
            })
        });
    };

    HandleErrorMessages = ErrorMessage

    API_Calls = {
        GetWalletDts: GetWalletDts,
        WalletManage: WalletManage,
        Login: Login_API,
        TierManage: TierManage,
        Payments: {
            CreatePayment: CreatePayment,
            CheckPaymentStatus: CheckPaymentStatus
        },
        AlRajhi: {
            CheckIfUserAvailable: CheckIfUserAvailable,
            GetPaymentLink:GetPaymentLink,
            GetNafathLink:GetNafathLink,
            ProcessNafathLink:ProcessNafathLink
        }
    }
}

export default new API();
