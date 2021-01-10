// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
    TransactionDetailsReqType, TransactionDetailsResType, TransactionHistoryReqType, TransactionHistoryResType,
    WalletToMerchantExecutionReqType,
    WalletToMerchantExecutionResType,
    WalletToMerchantValidationReqType,
    WalletToMerchantValidationResType, WalletToMobileExecutionReqType, WalletToMobileExecutionResType,
    WalletToMobileValidationReqType,
    WalletToMobileValidationResType,
    WalletToWalletExecutionReqType,
    WalletToWalletExecutionResType,
    WalletToWalletValidationReqType,
    WalletToWalletValidationResType,
} from './transfers.types';
import moment from 'moment';
import _ from 'lodash';
import {Util} from '../util';

class TransfersMapping {
    validate: (res: APIResponseStructureType)=>any;

    constructor(validateFun: any) {
        this.validate = validateFun;
    }


    walletToWalletValidationReq(req: WalletToWalletValidationReqType): any {
        return ({
            amount: {
                value: req.amt,
                currency: req.currency,
            },
            consumerId: req.consumerId,
            transactionRequestType: req.paymentType,
            sourceWalletNumber: req.sourceWalletNum,
            targetWalletNumber: req.targetWalletNum,
        });
    }

    walletToWalletValidationRes(res: any): { body: WalletToWalletValidationResType } & APIResponseType {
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
                })),
            }
        );
    }


    //todo check with BE why we are getting array of fees, what is the scenario
    walletToWalletExecutionReq(req: WalletToWalletExecutionReqType): any {
        return ({
            amount: {
                value: req.amt,
                currency: req.currency,
            },
            transactionDescription: req.paymentDescription,
            transactionPurpose: req.paymentPurposeCode,
            transactionRequestType: req.paymentType,
            sourceWalletNumber: req.sourceWalletNum,
            targetWalletNumber: req.targetWalletNum,
        });
    }

    walletToWalletExecutionRes(res: any): { body: WalletToWalletExecutionResType } & APIResponseType {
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
                    newBalance: {currency: body.newBalance.currency, value: body.newBalance.value},
                    transactionId: body.transactionReferenceId,
                },
            }
        );
    }


    walletToMerchantValidationReq(req: WalletToMerchantValidationReqType): any {
        return ({
            amount: {
                value: req.amt,
                currency: req.currency,
            },
            consumerId: req.consumerId,
            transactionRequestType: req.paymentType,
            sourceWalletNumber: req.sourceWalletNum,
            targetTerminalId: req.targetTerminalId,
        });
    }

    walletToMerchantValidationRes(res: any): { body: WalletToMerchantValidationResType } & APIResponseType {
        console.log('----', res);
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
        console.log(body);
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


    //todo check with BE why we are getting array of fees, what is the scenario
    walletToMerchantExecutionReq(req: WalletToMerchantExecutionReqType): any {
        return ({
            amount: {
                value: req.amt,
                currency: req.currency,
            },
            transactionDescription: req.paymentDescription,
            transactionPurpose: req.paymentPurposeCode,
            transactionRequestType: req.paymentType,
            sourceWalletNumber: req.sourceWalletNum,
            targetTerminalId: req.targetTerminalId,
        });
    }

    walletToMerchantExecutionRes(res: any): { body: WalletToMerchantExecutionResType } & APIResponseType {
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
                    newBalance: {currency: body.newBalance.currency, value: body.newBalance.value},
                    transactionId: body.transactionReferenceId,
                },
            }
        );
    }


    walletToMobileValidationReq(req: WalletToMobileValidationReqType): any {
        return ({
            amount: {
                value: req.amt,
                currency: req.currency,
            },
            transactionRequestType: req.paymentType,
            sourceWalletNumber: req.sourceWalletNum,
            targetMobileNumber: req.targetMobileNum,
        });
    }

    walletToMobileValidationRes(res: any): { body: WalletToMobileValidationResType } & APIResponseType {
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
                })),
            }
        );
    }


    //todo check with BE why we are getting array of fees, what is the scenario
    walletToMobileExecutionReq(req: WalletToMobileExecutionReqType): any {
        return ({
            amount: {
                value: req.amt,
                currency: req.currency,
            },
            transactionDescription: req.paymentDescription,
            transactionPurpose: req.paymentPurposeCode,
            transactionRequestType: req.paymentType,
            sourceWalletNumber: req.sourceWalletNum,
            targetMobileNumber: req.targetMobileNum,
        });
    }

    walletToMobileExecutionRes(res: any): { body: WalletToMobileExecutionResType } & APIResponseType {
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
                    newBalance: {currency: body.newBalance.currency, value: body.newBalance.value},
                    transactionId: body.transactionReferenceId,
                },
            }
        );
    }


    transactionHistoryReq(req: TransactionHistoryReqType): any {
        return ({
            walletNum: req.walletNum,
            offset: req.offset,
            limit: req.limit,
            dateFrom: req.dateFrom,
            dateTo: req.dateTo,
            type: req.type,
            transactionType: req.sign,
        });

    }

    transactionHistoryRes(res: { body: TransactionHistoryResType }): any {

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

        var list;
        if (validate === 'E430063') {
            list = [];
        } else {
            list = body.transactions.map(item => ({
                amount: {
                    currency: item.amount.currency,
                    value: item.amount.value,
                },
                billNumber: item.billNumber,
                billerId: item.billerId,
                cardSuffix: item.cardSuffix,
                counterpartIBAN: item.counterpartIBAN,
                counterpartMobileNumber: item.counterpartMobileNumber,
                counterpartPartyNameAr: item.counterpartPartyNameAr,
                counterpartPartyNameEn: item.counterpartPartyNameEn,
                feeAmount: {
                    currency: item.feeAmount.currency,
                    value: item.feeAmount.value,
                },
                parentTransactionReferenceNumber: item.parentTransactionReferenceNumber,
                transactionDateAndTime: moment(item.transactionDateAndTime, 'DD-MM-YYYY hh:mm:ss.sss'),
                timeFormat: moment().diff(moment(item.transactionDateAndTime, 'DD-MM-YYYY hh:mm:ss.sss'), 'days') > 0 ? moment(item.transactionDateAndTime, 'DD-MM-YYYY hh:mm:ss.sss').format('hh:mm A') : moment(item.transactionDateAndTime, 'DD-MM-YYYY hh:mm:ss.sss').fromNow(),
                transactionReferenceId: item.transactionReferenceId,
                transactionRequestType: item.transactionRequestType,
                transactionType: item.transactionType,
                vatAmount: {
                    currency: item.vatAmount.currency,
                    value: item.vatAmount.value,
                },

            }));
        }

        //group list by date only
        const groupedList = (_.groupBy(list, function (o) {
            return o.transactionDateAndTime.format('l');
        }));
        //sort list by date
        const myArray = Object.keys(groupedList).sort((a, b) => {
            const newA = moment(a);
            const newB = moment(b);
            return (newB.unix() - newA.unix());
        });

        //format date and return it as title
        const finalList = myArray.map((element) => {
            const formattedDate = Util.Functions.FormatDateRelativeToToday(element);
            return ({title: formattedDate, data: groupedList[element]});
        });

        return (
            {
                withError: false,
                body: {
                    transactionsCount: body.transactionsCount,
                    transactions: finalList,
                },
            }
        );
    }

    transactionDetailsReq(req: TransactionDetailsReqType): any {
        return ({
            trxRefNum: req.trxRefNum,

        });

    }

    transactionDetailsRes(res): any {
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
                    transactionReferenceNumber: body.transactionReferenceNumber,
                    transactionDescription: body.transactionDescription,
                    transactionType: body.transactionType,
                    transactionSign: body.transactionSign,
                    transactionAmount: {
                        amount: body.transactionAmount.amount,
                        currency: body.transactionAmount.currency,
                    },
                    transactionFees: {
                        principleAmount: {
                            amount: body.transactionFees.principleAmount.amount,
                            currency: body.transactionFees.principleAmount.currency,
                        },
                        feeAmount: {
                            amount: body.transactionFees.feeAmount.amount,
                            currency: body.transactionFees.feeAmount.currency,
                        },
                        vatAmount: {
                            amount: body.transactionFees.vatAmount.amount,
                            currency: body.transactionFees.vatAmount.currency,
                        },
                        bankFeeAmount: {
                            amount: body.transactionFees.bankFeeAmount.amount,
                            currency: body.transactionFees.bankFeeAmount.currency,
                        },
                        bankVATAmount: {
                            amount: body.transactionFees.bankVATAmount.amount,
                            currency: body.transactionFees.bankVATAmount.currency,
                        },
                    },
                    parentTransactionId: body.parentTransactionId,
                    counterpartyMobileNumber: body.counterpartyMobileNumber,
                    counterpartyAccount: body.counterpartyAccount,
                    counterpartyAccountType: body.counterpartyAccountType,
                    transactionTimeStamp: body.transactionTimeStamp,
                    initiatorName: body.initiatorName,
                    receiverName: body.receiverName,
                    cardNumber: body.cardNumber,
                },
            }
        );
    }


}

export default TransfersMapping;
