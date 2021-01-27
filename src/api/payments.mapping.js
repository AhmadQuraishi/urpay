// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {GetConsumerDetailsResType} from './consumerMng.types';
import type {
    ConfirmCardTopUpReqType,
    ConfirmCardTopUpResType, ExecuteApplePayReqType, ExecuteApplePayResType,
    InitiateCardTopUpReqType,
    InitiateCardTopUpResType,
    ValidateCardTopUpReqType,
    ValidateCardTopUpResType,
} from './payments.types';

class PaymentsMapping {
    validate: (res: APIResponseStructureType)=>*;

    constructor(validateFun: any) {
        this.validate = validateFun;
    }


    initiateCardTopUpReq(req: InitiateCardTopUpReqType): any {
        //get expiry month & year from MM/YY format to be able to convert it to MM-YYYY format
        const [month, year] = req.expiryDate.split('/');
        return ({
            walletNumber: req.walletNum,
            transactionRequestType: req.txnRequestType,
            amount: {
                value: req.amt,
                currency: req.currency,
            },
            cardNetwork: req.cardNetwork,
            cardInfo: {
                cardNumber: req.cardNum,
                cardHolderName: req.cardHolderName,
                cvv2: req.cvv2,
                expiryDate: `${month}-20${year}`,
                cardSuffix: req.displayNumber,
                type: req.type,
            },
        });
    }

    initiateCardTopUpRes(res: any): { body: InitiateCardTopUpResType } & APIResponseType {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {
                    txnRefNum: body.transactionReferenceId,
                    paymentRefNum: body.paymentReferenceNumber,
                    require3DSecurity: body.secure3DFlg === true,
                    callBack3DSecurityURL: body.secure3DCallbackURL,
                    status: body.status,
                },
            }
        );
    }


    validateCardTopUpReq(req: ValidateCardTopUpReqType): any {
        return ({
            amount: {
                value: req.amt,
                currency: req.currency,
            },
            cardType: req.cardNetwork,
        });
    }

    validateCardTopUpRes(res: any): { body: ValidateCardTopUpResType } & APIResponseType {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {
                    txnId: body.transactionId,
                    principleAmount: {
                        amt: body.fees.principleAmount.value,
                        currency: body.fees.principleAmount.currency,
                    },
                    feeAmount: {amt: body.fees.feeAmount.value, currency: body.fees.feeAmount.currency},
                    vatAmount: {amt: body.fees.vatAmount.value, currency: body.fees.vatAmount.currency},
                    bankFeeAmount: {amt: body.fees.bankFeeAmount.value, currency: body.fees.bankFeeAmount.currency},
                    bankVATAmount: {amt: body.fees.bankVATAmount.value, currency: body.fees.bankVATAmount.currency},
                },
            }
        );
    }

    confirmCardTopUpReq(req: ConfirmCardTopUpReqType): any {
        return ({
            transactionReferenceId: req.txnRefNum,
            paymentReferenceNumber: req.paymentRefNum,
            amount: {
                value: req.amt,
                currency: req.currency,
            },
            walletNumber: req.walletNum,
        });
    }

    confirmCardTopUpRes(res: any): { body: ConfirmCardTopUpResType } & APIResponseType {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {
                    status: body.status,
                },
            }
        );
    }


    executeApplePayReq(req: ExecuteApplePayReqType): any {
        let cardType;
        switch (req.cardType) {
            case '0':
                cardType = 'Unknown';
                break;
            case '1':
                cardType = 'Debit';
                break;
            case '2':
                cardType = 'Credit';
                break;
            case '3':
                cardType = 'Prepaid';
                break;
            case '4':
                cardType = 'Store';
                break;
            default:
                cardType = 'Unknown';
        }
        return ({
            amount: {
                value: parseFloat(req.amt),
                currency: req.currency,
            },
            walletNumber: req.walletNum,
            transactionRequestType: req.transactionRequestType,
            applePayToken: req.applePayToken,
            paymentData: req.paymentData,
            cardSuffix: req.cardSuffix,
            cardType: cardType,
            cardNetwork: req.cardNetwork,
        });
    }

    executeApplePayRes(res: any): { body: ExecuteApplePayResType } & APIResponseType {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {
                    status: body.status,
                    txnRefNum: body.transactionReferenceNumber,
                },
            }
        );
    }
}

export default PaymentsMapping;
