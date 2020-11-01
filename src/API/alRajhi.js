import {Util} from "../util";
import API from "./index";
import axios from "axios";
import {GENERAL_ISSUE_CUSTOM, INTERNET_CONNECTION_FAILED} from "./_APIErrorCodes";
import type {GetWalletDtsType} from "./walletMng";


export const CheckIfUserAvailable = (userId: string): Promise<GetWalletDtsType> => {
    const FUNCTION_URL = `/customers/1.0.1/${userId}?referenceType=IDNumber&filter=basicDetails&IDTypeCategory=I&customerStatus=0&maximumRecords=10&offset=10`;

    const idType = Util.Functions.GetIDType(userId);

    const request = axios.get(`${API.AlRajhi_URL}${FUNCTION_URL}`, {
        params: {
            referenceType: "IDNumber",
            filter: "basicDetails",
            IDTypeCategory: "I",
            customerStatus: "0",
            maximumRecords: "10",
            offset: "10",
        },
        headers: {
            "Content-Type": 'application/json',
            'X-IBM-Client-Id': '54129ffb868c345112072fa5276ca5fe',
            'X-IBM-Client-Secret': '13bd768d60292de80da84a73557fa11e',
            'sessionLanguage': 'EN',
            'CIC': '0000000003059281',
            'IDType': idType,
            "IDNumber": userId,

        }
    });
    return request.then(({data}) => {
        const {matchedRecords, customerInformationList} = data.body;
        const {statusCode, statusDescription} = data.header;


        if (statusCode !== "I000000") {
            return Promise.reject(statusDescription);
        }

        if (matchedRecords > 0) {
            return Promise.resolve({found: true, data: customerInformationList[0]});
        } else {
            return Promise.resolve({found: false});
        }
    }, (e) => {
        console.log(e);
        return Promise.reject(e);
    })
}


export const GetPaymentLink = (encryptedData: string): Promise<GetWalletDtsType> => {

    const data = [{
        "id": "QZtIfHtn233I17a",
        "trandata": encryptedData,
        "responseURL": "http://34.254.168.73:17080/PGW/Success",
        "errorURL": "http://34.254.168.73:17080/PGW/Fail"
    }]
    const request = axios.post(`${API.AlRajhi_PAYMENT_URL}`, data);
    return request.then(({data}) => {
        const response = data[0];
        if (response.status === "1") {
            const [paymentId, ...url] = response.result.split(":");
            return Promise.resolve(`${url.join(":")}?PaymentID=${paymentId}`);
        } else {
            return Promise.reject('error');
        }
    }, (e) => {
        console.log(e);
        return Promise.reject(e);
    })
}


export const GetNafathLink = (): * => {
    const FUNCTION_URL = `/accounts/1.0.0/nafath-url/`;


    const request = axios.get(`${API.AlRajhi_URL}${FUNCTION_URL}`, {
        headers: {
            "Content-Type": 'application/json',
            'X-IBM-Client-Id': '54129ffb868c345112072fa5276ca5fe',
            'X-IBM-Client-Secret': '13bd768d60292de80da84a73557fa11e',
            'sessionLanguage': 'EN',
            'CIC': '0000000003059281',
            'Authorization': '1111'

        }
    });
    return request.then(({data}) => {
        const {nafathURL} = data.body;
        const {statusCode, statusDescription} = data.header;

        if (statusCode !== "I000000") {
            return Promise.reject(statusDescription);
        }

        return (nafathURL);
    }, (e) => {
        console.log(e);
        return Promise.reject(e);
    })
}

export const ProcessNafathLink = (id, signature: string, jwt: string): * => {
    const FUNCTION_URL = `accounts/1.0.0/nafath-response`;


    const request = axios.post(`${API.AlRajhi_URL}${FUNCTION_URL}`,
        {
            signature:signature,
            nafathJWT:jwt
        },
        {
            headers: {
                "Content-Type": 'application/json',
                'X-IBM-Client-Id': '54129ffb868c345112072fa5276ca5fe',
                'X-IBM-Client-Secret': '13bd768d60292de80da84a73557fa11e',
                'sessionLanguage': 'EN',
                'CIC': '0000000003059281',
                'Authorization': '1111',
                'IDNumber': id.toString()

            }
        });
    return request.then(({data}) => {
        const {nafathURL} = data.body;
        const {statusCode, statusDescription} = data.header;

        if (statusCode !== "I000000") {
            return Promise.reject(statusDescription);
        }

        return (nafathURL);
    }, (e) => {
        console.log(e);
        return Promise.reject(e);
    })
}

