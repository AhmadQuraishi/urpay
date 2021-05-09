import _ from 'lodash';
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
    AmendMoneygramReqType,
    CancelMoneygramReqType,
    GetMoneyGramBeneficiaryDynamicFieldsReqType,
    GetMoneyGramBeneficiaryDynamicFieldsResType, GetMoneyGramDetailsReqType,
    GetMoneyGramLookupReqType,
    GetMoneyGramLookupResType,
    ValidateMoneyGramTransferReqType,
    ValidateMoneyGramTransferResType,
} from './moneygram.types';


class MoneyGramMapping {
    validate: (res: APIResponseStructureType)=>*;

    constructor(validateFun: any) {
        this.validate = validateFun;
    }

    getMoneyGramBeneficiaryDynamicFieldsReq(req: GetMoneyGramBeneficiaryDynamicFieldsReqType): any {
        return ({
            receiveCountry: req.receiveCountry,
            deliveryOption: req.deliveryOption,
            receiveCurrency: req.receiveCurrency,
            receiveAgentID: req.receiveAgentID,
        });
    }

    getMoneyGramBeneficiaryDynamicFieldsRes(res: any): { body: GetMoneyGramBeneficiaryDynamicFieldsResType } & APIResponseType {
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

        return ({
            withError: false,
            body: body.map(element => (
                {
                    xmlTag: element.xmlTag,
                    visibility: element.visibility,
                    fieldLabel: element.fieldLabel,
                    displayOrder: element.displayOrder,
                    fieldCategory: element.fieldCategory,
                    fieldCategoryLabel: element.fieldCategoryLabel,
                    dynamic: element.dynamic,
                    fieldMax: element.fieldMax,
                    fieldMin: element.fieldMin,
                    dataType: element.dataType,
                    enumerated: element.enumerated,
                    defaultValue: element.defaultValue,
                    validationRegEx: element.validationRegEx,
                    arrayName: element.arrayName,
                    arrayLength: element.arrayLength,
                    exampleFormat: element.exampleFormat,
                    enumeratedValues: {
                        enumeratedValueInfo: element?.enumeratedValues?.enumeratedValueInfo?.map(innerElement => ({
                            value: innerElement.value,
                            label: innerElement.label,
                        })),
                    },

                })),
        });


    }

    getMoneyGramLookupReq(req: GetMoneyGramLookupReqType): any {
        return ({
            countryCode: req.countryCode,
            returnCountriesList: req.returnCountriesList,
            returnCountryCurrenciesList: req.returnCountryCurrenciesList,
            returnStatesList: req.returnStatesList,
            returnCurrenciesList: req.returnCurrenciesList,
            returnDeliveryOptionsList: req.returnDeliveryOptionsList,
        });
    }

    getMoneyGramLookupRes(res: any): { body: GetMoneyGramBeneficiaryDynamicFieldsResType } & APIResponseType {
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

        console.log('---->', body.deliveryOptionsList);
        return ({
            withError: false,
            body: {
                countriesList: _.sortBy(body.countriesList, x => (x.countryName))?.map(element => ({
                    baseReceiveCurrency: element.baseReceiveCurrency,
                    countryCode: element.countryCode,
                    countryLegacyCode: element.countryLegacyCode,
                    countryName: element.countryName,
                    directedSendCountry: element.directedSendCountry === 'Y',
                    isZipCodeRequired: element.isZipCodeRequired === 'Y',
                    mgDirectedSendCountry: element.mgDirectedSendCountry === 'Y',
                    receiveActive: element.receiveActive === 'Y',
                    sendActive: element.sendActive === 'Y',
                }))
                ,
                countryCurrenciesList: body.countryCurrenciesList?.map(element => ({
                    agentManaged: element.mgManaged,
                    baseCurrency: element.baseCurrency,
                    checkDigitAlg: element.checkDigitAlg,
                    countryCode: element.countryCode,
                    deliveryOption: element.deliveryOption,
                    indicativeRateAvailable: element.indicativeRateAvailable === 'Y',
                    localCurrency: element.localCurrency,
                    mgManaged: element.mgManaged,
                    receiveAgentAbbreviation: element.receiveAgentAbbreviation,
                    receiveAgentId: element.receiveAgentId,
                    receiveCurrency: element.receiveCurrency,
                    validationExprs: element.validationExprs,
                }))
                ,
                statesList: body.statesList?.map(element => ({
                    countryCode: element.countryCode,
                    stateProvinceCode: element.stateProvinceCode,
                    stateProvinceName: element.stateProvinceName,
                }))
                ,
                currenciesList: body.currenciesList?.map(element => ({
                    currencyCode: element.currencyCode,
                    currencyName: element.currencyName,
                    currencyPrecision: element.currencyPrecision,
                }))
                ,
                deliveryOptionsList: body.deliveryOptionsList?.map(element => ({
                    deliveryOption: element.deliveryOption,
                    deliveryOptionId: element.deliveryOptionId,
                    deliveryOptionName: element.deliveryOptionName,
                    dssOption: element.dssOption,
                })),
            },
        });


    }

    validateMoneyGramTransferReq(req: ValidateMoneyGramTransferReqType): any {
        return ({
            beneficiaryId: req.beneficiaryId,
            sourceConsumerId: req.sourceConsumerId,
            sourceWalletNumber: req.sourceWalletNumber,
            deliveryOption: req.deliveryOption,
            sendAmount: req.sendAmount,
            sendCurrency: req.sendCurrency,
            transactionRequestType: req.transactionRequestType,
            promoCode: req.promoCode,
            purposeOfTransaction: req.purposeOfTransaction,
            sourceOfIncome: req.sourceOfIncome,
            senderIntendedUseOfMGIServices: req.senderIntendedUseOfMGIServices,
            destinationState: req.destinationState,
            receiveCountry: req.receiveCountry,
            receiveCurrency: req.receiveCurrency,
            receiverFirstName: req.receiverFirstName,
            receiverMiddleName: req.receiverMiddleName,
            receiverLastName: req.receiverLastName,
            receiverLastName2: req.receiverLastName2,
            receiverAddress: req.receiverAddress,
            receiverCity: req.receiverCity,
            receiverPhoneNumber: req.receiverPhoneNumber,
            receiverDateOfBirth: req.receiverDateOfBirth,
            receiverCountryOfBirth: req.receiverCountryOfBirth,
            receivercitizenship: req.receivercitizenship,
            receiverIdNumber: req.receiverIdNumber,
            receiverIdType: req.receiverIdType,
            receiverIdIssuanceCountry: req.receiverIdIssuanceCountry,
            receiverOccupation: req.receiverOccupation,
            receiverRelationship: req.receiverRelationship,
            receiverPhoneCountryCode: req.receiverPhoneCountryCode,
            accountNumber: req.accountNumber,
            bankIdentifier: req.bankIdentifier,
            receiveAgentID: req.receiveAgentID,
            receiverDynamicFields: {
                keyValuePair: req.receiverDynamicFields?.keyValuePair?.map(element => ({
                    fieldName: Object.keys(element)[0],
                    fieldValue: element[Object.keys(element)[0]],
                })),

            },

        });

    }

    validateMoneyGramTransferRes(res: any): { body: ValidateMoneyGramTransferResType } & APIResponseType {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return ({
            withError: false,
            body: {
                executeBody: body,
                token: httpHeader.moneygramSignature,
                feeInfo: {
                    totalVatAmount: body.feeInfo?.totalVatAmount,
                    exchangeRateApplied: body.feeInfo?.exchangeRateApplied,
                    estimatedReceiveAmount: body.feeInfo?.estimatedReceiveAmount,
                    estimatedReceiveCurrency: body.feeInfo?.estimatedReceiveCurrency,
                    estimatedExchangeRate: body.feeInfo?.estimatedExchangeRate,
                    validReceiveAmount: body.feeInfo?.validReceiveAmount,
                    validReceiveCurrency: body.feeInfo?.validReceiveCurrency,
                    sendAmounts: {
                        sendAmount: body.feeInfo?.sendAmounts?.sendAmount,
                        sendCurrency: body.feeInfo?.sendAmounts?.sendCurrency,
                        totalSendFees: body.feeInfo?.sendAmounts?.totalSendFees,
                        totalDiscountAmount: body.feeInfo?.sendAmounts?.totalDiscountAmount,
                        totalSendTaxes: body.feeInfo?.sendAmounts?.totalSendTaxes,
                        totalAmountToCollect: body.feeInfo?.sendAmounts?.totalAmountToCollect,
                    },
                    receiveAmounts: {
                        payoutCurrency: body.feeInfo?.receiveAmounts?.payoutCurrency,
                        totalReceiveFees: body.feeInfo?.receiveAmounts?.totalReceiveFees,
                        totalReceiveTaxes: body.feeInfo?.receiveAmounts?.totalReceiveTaxes,
                        totalReceiveAmount: body.feeInfo?.receiveAmounts?.totalReceiveAmount,
                    },
                },
            }
            ,
        });
    }

    executeMoneyGramReq(req) {
        return (req);
    }

    executeMoneyGramRes(res) {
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
        return ({
            withError: false,
            body: {
                transactionReferenceId: body.transactionReferenceId,
                referenceNumber: body.referenceNumber,
                partnerConfirmationNumber: body.partnerConfirmationNumber,
                partnerName: body.partnerName,
                expectedDateOfDelivery: body.expectedDateOfDelivery,
                transactionDateTime: body.transactionDateTime,
            },

        });
    }

    getMoneygramDetailsReq(req: GetMoneyGramDetailsReqType) {
        return ({});
    }

    getMoneygramDetailsRes(res) {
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
        return ({
            withError: false,
            body: body,

        });
    }

    cancelMoneygramReq(req: CancelMoneygramReqType) {
        return ({
            transactionReferenceId: req.txnRef,
            walletNumber: req.walletNum,
            reversalReason: req.reason,
        });
    }

    cancelMoneygramRes(res) {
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
        return ({
            withError: false,
            body: body,

        });
    }

    amendMoneygramReq(req: AmendMoneygramReqType) {
        return ({
            sourceWalletNumber: req.walletNum,
            transactionReferenceNumber: req.txnRef,
            receiverInfo: {
                beneficiaryId: req.beneficiaryId,
                firstName: req.firstName,
                middleName: req.middleName,
                lastName: req.lastName,
                lastName2: req.lastName2,
            },
        });
    }

    amendMoneygramRes(res) {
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
        return ({
            withError: false,
            body: body,

        });
    }

}


export default MoneyGramMapping;
