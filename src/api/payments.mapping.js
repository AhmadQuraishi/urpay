// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {GetConsumerDetailsResType} from './consumerMng.types';
import type {
    ConfirmCardTopUpReqType,
    ConfirmCardTopUpResType,
    ExecuteApplePayReqType,
    ExecuteApplePayResType,
    InitiateCardTopUpReqType,
    InitiateCardTopUpResType,
    LoyaltyPointInitiateValidateReqType,
    LoyaltyPointTopupConfirmReqType, LoyaltyPointTopupConfirmResType,
    LoyaltyPointTopupInitiateReqType,
    ValidateCardTopUpReqType,
    ValidateCardTopUpResType,
    GetConsumerSavedCardReqType, GetConsumerSavedCardResType,
    CreateSavedCardReqType, CreateSavedCardResType,
    DeleteSavedCardReqType, DeleteSavedCardResType,
    UpdateSavedCardReqType, UpdateSavedCardResType,
} from './payments.types';

class PaymentsMapping {
    validate: (res: APIResponseStructureType)=>*;

    constructor(validateFun: any) {
        this.validate = validateFun;
    }


    initiateCardTopUpReq(req: InitiateCardTopUpReqType): any {
        //get expiry month & year from MM/YY format to be able to convert it to MM-YYYY format
        if (req.saveCardFlag === 'Y') {
            return ({
                walletNumber: req.walletNum,
                consumerId: req.consumerId,
                transactionRequestType: req.txnRequestType,
                amount: {
                    value: req.amt,
                    currency: req.currency,
                },
                savedCardInfo: {
                    cardId: req.savedCardInfo.cardId,
                    cvv2: req.savedCardInfo.cvv2,
                },
                saveCardFlag: req.saveCardFlag,
            });
        }

        const [month, year] = req.expiryDate.split('/');
        return ({
            walletNumber: req.walletNum,
            consumerId: req.consumerId,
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
                setPrimaryFlag:req.setPrimaryFlag?"Y":"N"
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
                    amt: body.totalAmount.value,
                    currency: body.totalAmount.currency,
                    status: body.status,
                },
            }
        );
    }


    validateCardTopUpReq(req: ValidateCardTopUpReqType): any {
        return ({
            walletNumber: req.walletNum,
            amount: {
                value: req.amt,
                currency: req.currency,
            },
            transactionRequestType: req.cardNetwork,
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
        console.log('here is the body firs', body.fees);
        return (
            {
                withError: false,
                body: body.fees.map(fees => ({
                    category: fees.category,
                    feeAmt: {value: fees.feeAmount.value, currency: fees.feeAmount.currency},
                    percentage: fees.percentage,
                    paymentType: fees.type,
                    vatAmt: {value: fees.vatAmount.value, currency: fees.vatAmount.currency},
                })),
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


    loyaltyPointTopupValidateReq(req: LoyaltyPointInitiateValidateReqType): any {
        return ({
            walletNumber: req.walletNum,
            amount: {
                value: req.amount,
                currency: req.currency,
            },
            transactionRequestType: req.txnType,
        });
    }

    loyaltyPointTopupValidateRes(res: any): { body: ValidateCardTopUpResType } & APIResponseType {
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
                body: body.fees.map(fees => ({
                    category: fees.category,
                    feeAmt: {value: fees.feeAmount.value, currency: fees.feeAmount.currency},
                    percentage: fees.percentage,
                    paymentType: fees.type,
                    vatAmt: {value: fees.vatAmount.value, currency: fees.vatAmount.currency},
                }))[0],
            }
        );
    }

    loyaltyPointTopupInitiateReq(req: LoyaltyPointTopupInitiateReqType): any {
        return ({
            walletNumber: req.walletNum,
            amount: {
                value: req.amount,
                currency: req.currency,
            },
            transactionRequestType: req.txnType,
        });
    }

    loyaltyPointTopupInitiateRes(res: any): { body: LoyaltyPointTopupInitiateResType } & APIResponseType {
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
                    mobile: body.mobileNumber,
                    otpToken: body.otpToken,
                    fees: body.fees.map(fees => ({
                        category: fees.category,
                        feeAmt: {value: fees.feeAmount.value, currency: fees.feeAmount.currency},
                        percentage: fees.percentage,
                        paymentType: fees.type,
                        vatAmt: {value: fees.vatAmount.value, currency: fees.vatAmount.currency},
                    }))[0],
                },
            }
        );
    }

    getConsumerSavedCardReq(req: GetConsumerSavedCardReqType): any {
        return ({
            consumerPartyId: req.consumerPartyId,
            consumerUserId: req.consumerUserId,
            savedCardId: req.savedCardId,
        });
    }

    getConsumerSavedCardRes(res: any): { body: GetConsumerSavedCardResType } & APIResponseType {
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
                    mobile: body.mobileNumber,
                    otpToken: body.otpToken,
                    fees: body.fees.map(fees => ({
                        category: fees.category,
                        feeAmt: {value: fees.feeAmount.value, currency: fees.feeAmount.currency},
                        percentage: fees.percentage,
                        paymentType: fees.type,
                        vatAmt: {value: fees.vatAmount.value, currency: fees.vatAmount.currency},
                    }))[0],
                },
            }
        );
    }


    loyaltyPointTopupConfirmReq(req: LoyaltyPointTopupConfirmReqType): any {
        return ({
            amount: {
                value: req.amount,
                currency: req.currency,
            },
            walletNumber: req.walletNum,
            otpToken: req.otpToken,
            otpValue: req.otpValue,
            transactionReferenceId: req.txnRefNumb,
        });
    }

    loyaltyPointTopupConfirmRes(res: any): { body: LoyaltyPointTopupConfirmResType } & APIResponseType {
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
                    transactionStatus: body.transactionStatus,
                },
            }
        );
    }


    getConsumerSavedCardReq(req: GetConsumerSavedCardReqType): any {
        return ({
            consumerPartyId: req.consumerPartyId,
            consumerUserId: req.consumerUserId,
            savedCardId: req.savedCardId,
        });
    }

    getConsumerSavedCardRes(res: any): { body: GetConsumerSavedCardResType } & APIResponseType {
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
                body: body.map(element => ({
                    cardAlias: element.cardAlias,
                    isPrimary: element.isPrimary,
                    maskedCardNumber: element.maskedCardNumber,
                    type: element.type,
                    savedCardId: element.savedCardId,
                })),
            }
        );
    }

    createSavedCardReq(req: CreateSavedCardReqType): any {
        return ({
            type: req.type,
            cardAlias: req.cardAlias,
            isPrimary: req.isPrimary,
            cardNumber: req.cardNumber,
            expiryMonth: req.expiryMonth,
            expiryYear: req.expiryYear,
        });
    }

    createSavedCardRes(res: any): { body: ExecuteApplePayResType } & APIResponseType {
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
                    savedCardId: body.savedCardId,
                },
            }
        );
    }

    updateSavedCardReq(req: UpdateSavedCardReqType): any {
        return ({
            cardAlias: req.cardAlias,
            isPrimary: req.isPrimary,
            savedCardId: req.savedCardId,
        });
    }

    updateSavedCardRes(res: any): { body: UpdateSavedCardResType } & APIResponseType {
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

    deleteSavedCardReq(req: DeleteSavedCardReqType): any {
        return ({

            consumerId: req.consumerId,
        });
    }

    deleteSavedCardRes(res: any): { body: DeleteSavedCardResType } & APIResponseType {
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
                body: {},
            }
        );
    }


    loyaltyPointTopupValidateReq(req: LoyaltyPointInitiateValidateReqType): any {
        return ({
            walletNumber: req.walletNum,
            amount: {
                value: req.amount,
                currency: req.currency,
            },
            transactionRequestType: req.txnType,
        });
    }

    loyaltyPointTopupValidateRes(res: any): { body: ValidateCardTopUpResType } & APIResponseType {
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
                body: body.fees.map(fees => ({
                    category: fees.category,
                    feeAmt: {value: fees.feeAmount.value, currency: fees.feeAmount.currency},
                    percentage: fees.percentage,
                    paymentType: fees.type,
                    vatAmt: {value: fees.vatAmount.value, currency: fees.vatAmount.currency},
                }))[0],
            }
        );
    }

    loyaltyPointTopupInitiateReq(req: LoyaltyPointTopupInitiateReqType): any {
        return ({
            walletNumber: req.walletNum,
            amount: {
                value: req.amount,
                currency: req.currency,
            },
            transactionRequestType: req.txnType,
        });
    }

    loyaltyPointTopupInitiateRes(res: any): { body: LoyaltyPointTopupInitiateResType } & APIResponseType {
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
                    mobile: body.mobileNumber,
                    otpToken: body.otpToken,
                    fees: body.fees.map(fees => ({
                        category: fees.category,
                        feeAmt: {value: fees.feeAmount.value, currency: fees.feeAmount.currency},
                        percentage: fees.percentage,
                        paymentType: fees.type,
                        vatAmt: {value: fees.vatAmount.value, currency: fees.vatAmount.currency},
                    }))[0],
                },
            }
        );
    }


    loyaltyPointTopupConfirmReq(req: LoyaltyPointTopupConfirmReqType): any {
        return ({
            amount: {
                value: req.amount,
                currency: req.currency,
            },
            walletNumber: req.walletNum,
            otpToken: req.otpToken,
            otpValue: req.otpValue,
            transactionReferenceId: req.txnRefNumb,
        });
    }

    loyaltyPointTopupConfirmRes(res: any): { body: LoyaltyPointTopupConfirmResType } & APIResponseType {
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
                    transactionStatus: body.transactionStatus,
                },
            }
        );
    }


}

export default PaymentsMapping;
