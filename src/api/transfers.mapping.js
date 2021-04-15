// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
    MoneyGiftReqType,
    TransactionDetailsReqType,
    TransactionDetailsResType,
    TransactionHistoryReqType,
    TransactionHistoryResType, WalletToBankExecuteReqType, WalletToBankExecuteResType,
    WalletToBankReqType, WalletToBankResType, WalletToBankValidateReqType, WalletToBankValidateResType,
    WalletToMerchantExecutionReqType,
    WalletToMerchantExecutionResType,
    WalletToMerchantValidationReqType,
    WalletToMerchantValidationResType,
    WalletToMobileExecutionReqType,
    WalletToMobileExecutionResType,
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
            qrType: req.qrType,
        });
    }

    walletToMerchantValidationRes(res: any): { body: WalletToMerchantValidationResType } & APIResponseType {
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
            transactionRequestType: req.type,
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
                transactionDateAndTime: moment(item.transactionDateAndTime),
                timeFormat: moment().diff(moment(item.transactionDateAndTime), 'days') > 0 ? moment(item.transactionDateAndTime).format('hh:mm A') : moment(item.transactionDateAndTime).fromNow(),
                transactionReferenceId: item.transactionReferenceId,
                transactionRequestType: item.transactionRequestType,
                transactionType: item.transactionType,
                logo: item.counterpartPartyImage,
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

    moneyGiftReq(req: MoneyGiftReqType) {
        return ({
            amount: {
                currency: req.currency,
                value: req.amount,
            },
            sourceWalletNumber: req.sourceWalletNumber,
            targetMobileNumber: req.targetMobileNumber,
            transactionRequestType: req.transactionRequestType,
        });
    }

    moneyGiftRes(res: *): * {
        const body = res.body?.transaction;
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
                    transactionReferenceId: res.transactionReferenceId,
                },
            }
        );
    }


    transactionDetailsReq(req: TransactionDetailsReqType): any {
        return ({
            trxRefNum: req.trxRefNum,

        });

    }

    transactionDetailsRes(res: any): any {
        const body = res.body?.transaction;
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
                  amount: { value: body.amount.value, currency: body.amount.currency },
                  billNumber: body.billNumber,
                  billerId: body.billerId,
                  cardSuffix: body.cardSuffix,
                  counterpartIBAN: body.counterpartIBAN,
                  counterpartMobileNumber: body.counterpartMobileNumber,
                  counterpartPartyNameAr: body.counterpartPartyNameAr,
                  counterpartPartyNameEn: body.counterpartPartyNameEn,
                  feeAmount: {
                    value: body.feeAmount.value,
                    currency: body.feeAmount.currency,
                  },
                    originalAmount:{currency:body.originalAmount.currency,
                        value:body.originalAmount.value},
                  parentTransactionReferenceNumber: body.parentTransactionReferenceNumber,
                  transactionDateAndTime: moment(body.transactionDateAndTime),
                  transactionReferenceId: body.transactionReferenceId,
                  externalTransactionId: body.externalTransactionId,
                  transactionRequestType: body.transactionRequestType,
                  transactionType: body.transactionType,
                  vatAmount: {
                    value: body.vatAmount.value,
                    currency: body.vatAmount.currency,
                  },
                    vpan:body.vpan,
                },
            }
        );
    }


    walletToBankValidateReq(req: WalletToBankValidateReqType): any {
        return ({
            amount: {
                value: req.amount,
                currency: req.currency,
            },
            sourceWalletNumber: req.sourceWalletNumber,
            targetAdhocBeneficiaryFullName: req.targetAdhocBeneficiaryFullName,
            targetAdhocBeneficiaryIBAN: req.targetAdhocBeneficiaryIBAN,
            transactionRequestType: req.transactionRequestType,
        });
    }

    walletToBankValidateRes(res: any): { body: WalletToBankValidateResType } & APIResponseType {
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


    walletToBankExecuteReq(req: WalletToBankExecuteReqType): any {
        return ({
            amount: {
                currency: req.currency,
                value: req.amount,
            },
            sourceWalletNumber: req.sourceWalletNumber,
            targetAdhocBeneficiaryBankCode: req.targetAdhocBeneficiaryBankCode,
            targetAdhocBeneficiaryFullName: req.targetAdhocBeneficiaryFullName,
            targetAdhocBeneficiaryIBAN: req.targetAdhocBeneficiaryIBAN,
            transactionDescription: req.transactionDescription,
            transactionPurpose: req.transactionPurpose,
            transactionRequestType: req.transactionRequestType,
        });
    }

    walletToBankExecuteRes(res: any): { body: WalletToBankExecuteResType } & APIResponseType {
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
                    txnRef: body.transactionReferenceId,
                    bankTxnId: body.bankTransactionId,
                    transactionStatus: body.transactionStatus,
                },
            }
        );
    }


}

export default TransfersMapping;
