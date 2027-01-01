// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import {
  AmendBeneficiaryReqType,
  AmendBeneficiaryResType,
  ConfirmBeneficiaryReqType,
  ConfirmBeneficiaryResType,
  CreateBeneficiaryReqType,
  CreateBeneficiaryResType,
  DeleteBeneficiaryReqType,
  DeleteBeneficiaryResType,
  EditBeneficiaryDetailsReqType,
  GetBankFromIFSCReq,
  GetBankFromIFSCRes,
  GetBeneficiariesReqType,
  GetBeneficiariesResType,
  GetBeneficiaryDetailsReqType,
  GetBeneficiaryDetailsResType,
  GetCurrencyMappingReqType,
  GetCurrencyMappingResType,
  GetFrequentBeneficiariesResType,
  GetH2HRequiredFieldsReqType,
  GetH2HRequiredFieldsResType,
  GetInternationalBankBranchesReqType,
  GetInternationalBankBranchesResType,
  GetInternationalBankDistrictsResType,
  GetInternationalBanksReqType,
  GetInternationalBanksResType,
  GetMTOsOffersReqType,
  GetMTOsOffersResType,
  GetSupportedMTOsReqType,
  GetSupportedMTOsResType,
  ValidateBeneficiaryAccountReqType,
  ValidateBeneficiaryAccountResType,
  ValidateBeneficiaryReqType,
  ValidateBeneficiaryResType,
  ValidateInternationalBeneficiaryResType,
  CheckBenSanctionedReqType,
  CheckBenSanctionedResType,
} from './beneficiaries.types';
import i18n from '../i18next/i18n';
import _ from 'lodash';
import {Util} from '../util';
import {getTimeStamp} from 'urpay/utils/FUNC/consentUtils';

class BeneficiariesMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getBeneficiariesReq(req: GetBeneficiariesReqType) {
    return req;
  }

  getBeneficiariesRes(
    res: any
  ): {body: GetBeneficiariesResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        count: body.count,
        beneficiariesList:
          body.count === 0
            ? []
            : body.beneficiaries.map((x) => {
                return {
                  // for LOCAL beneficiaries
                  bankName:
                    i18n.language === 'ar'
                      ? x.bank?.bankNameAr
                      : x.bank?.bankNameEn,
                  ...x,
                };
              }),
      },
    };
  }

  createBeneficiaryReq(req: CreateBeneficiaryReqType): * {
    return {
      beneficiary: req.beneficiary,
      moneyTransferOperators: req.moneyTransferOperators,
      arbBeneficiaryValidation: req.arbBeneficiaryValidation
        ? {
            ...req.arbBeneficiaryValidation,
            clientTimestamp: getTimeStamp(),
          }
        : undefined,
    };
  }

  validateInternationalBeneficiaryResponse(res: any): {
    body: ValidateInternationalBeneficiaryResType | null,
  } & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        details: body.details,
        subErrors: body.subErrors,
        status: body.status,
      },
    };
  }

  createBeneficiaryRes(
    res: any
  ): {body: CreateBeneficiaryResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
        requestId: header?.requestId ?? body?.requestId,
      };
    }

    const requestId = header?.requestId ?? body?.requestId;

    return {
      withError: false,
      body: {
        id: body.beneficiaryId,
        status: body.status,
        requestId,
      },
      requestId,
    };
  }

  deleteBeneficiaryReq(req: DeleteBeneficiaryReqType): * {
    return {
      beneficiaryId: req.id,
    };
  }

  deleteBeneficiaryRes(
    res: any
  ): {body: DeleteBeneficiaryResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {},
    };
  }

  validateBeneficiaryReq(req: ValidateBeneficiaryReqType): * {
    return {
      accountHolderName: req.accountHolderName?.trim(),
      bankId: req.bankId,
      branchCode: req.branchCode,
      branchName: req.branchName,
      iban: req.iban,
      mobile: req.mobile,
      nickName: req.nickName,
      relationship: req.relationship,
      type: req.type,
    };
  }

  validateBeneficiaryRes(
    res: any
  ): {body: ValidateBeneficiaryResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {},
    };
  }

  getBankFromIFSCReq(req: GetBankFromIFSCReq): * {
    return {
      routingCode: req.ifscCode?.toUpperCase(),
    };
  }

  getBankFromIFSCRes(res: GetBankFromIFSCRes): * {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: body,
    };
  }

  getBeneficiaryDetailsReq(req: GetBeneficiaryDetailsReqType): * {
    return {};
  }

  getBeneficiaryDetailsRes(
    res: any
  ): {body: GetBeneficiaryDetailsResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    const accountNumber =
      body.moneyTransferOperators?.moneyGram?.dynamicFields?.keyValuePair?.find(
        (v) => Object.keys(v)[0] === 'accountNumber'
      );

    return {
      withError: false,
      body: {
        accountHolderName: body.beneficiary?.accountHolderName,
        address: body.beneficiary?.address,
        AMLReferenceId: body.beneficiary.amlReferenceId,
        // For local beneficiaries
        bankName:
          i18n.language === 'ar'
            ? body.beneficiary.bank?.bankNameAr
            : body.beneficiary.bank?.bankNameEn,
        bankId: body.beneficiary.bankId,
        bankCode: body.beneficiary.bank?.bankCode,
        beneficiaryId: body.beneficiary.beneficiaryId,
        citizenship: body.beneficiary.citizenship,
        city: body.beneficiary.city,
        countryCode: body.beneficiary.countryCode,
        countryOfBirth: body.beneficiary.countryOfBirth,
        dob: body.beneficiary.dob,
        fatherName: body.beneficiary.fatherName,
        firstName: body.beneficiary.firstName,
        grandFatherName: body.beneficiary.grandFatherName,
        iban: body.beneficiary.iban,
        identity: body.beneficiary.identity,
        isLocal: body.beneficiary.isLocal,
        lastName: body.beneficiary.lastName,
        updatesNeeded: body?.beneficiary?.updatesNeeded,
        mobile:
          body.beneficiary.mobile === null
            ? undefined
            : body.beneficiary.mobile,
        moneyTransferOperators: body.beneficiary.moneyTransferOperators,
        nickName: body.beneficiary.nickName,
        partyId: body.beneficiary.partyId,
        receiverCurrency: body.beneficiary.receiverCurrency,
        receiverPhoneCountryCode: body.beneficiary.receiverPhoneCountryCode,
        relationship: body.beneficiary.relationship,
        status: body.beneficiary.status,
        tanentId: body.beneficiary.tanentId,
        deliveryOption: body.beneficiary.deliveryOption,
        // TODO check MG or H2H
        moneyGram: {
          iban: body.moneyTransferOperators?.moneyGram?.iban,
          accountNumber: accountNumber
            ? accountNumber['accountNumber']
            : undefined,
          deliveryOption:
            body.moneyTransferOperators?.moneyGram?.deliveryOption,
          agentId: body.moneyTransferOperators?.moneyGram?.agentId,
          occupation: body.moneyTransferOperators?.moneyGram?.occupation,
          purposeOfTransaction:
            body.moneyTransferOperators?.moneyGram?.dynamicFields?.keyValuePair?.find(
              (v) => _.has(v, 'purposeOfTransaction')
            ),
          dynamicFields:
            body.moneyTransferOperators?.moneyGram?.dynamicFields?.keyValuePair?.map(
              (x) => x
            ) || [],
          // bankName: body.moneyTransferOperators?.moneyGram?.dynamicFields?.keyValuePair?.map(x=> {
          //   return x['BANKENAME']
          // })
        },
        hostToHost:
          body.moneyTransferOperators?.hostToHost === null ||
          body.moneyTransferOperators?.hostToHost === undefined
            ? null
            : {
                ...body.moneyTransferOperators?.hostToHost,
                transactionRequestType:
                  body.moneyTransferOperators?.hostToHost?.deliveryOption ===
                  Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.CASH_PICKUP
                    ? Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_CASH
                    : body.moneyTransferOperators?.hostToHost
                          ?.deliveryOption ===
                        Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.WALLET_TRANSFER
                      ? Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_WALLET_TRANSFER
                      : Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_ACCOUNT_DEPOSIT,
              },
        transfast:
          body.moneyTransferOperators?.transfast === null ||
          body.moneyTransferOperators?.transfast === undefined
            ? null
            : {
                ...body.moneyTransferOperators?.transfast,
              },
        westernUnion: body.moneyTransferOperators?.westernUnion
          ? body.moneyTransferOperators?.westernUnion
          : undefined,
        /** because response changed many times */
      },
    };
  }

  editBeneficiaryReq(req: EditBeneficiaryDetailsReqType): * {
    return {
      beneficiary: {
        accountHolderName: req.accountHolderName?.trim(),
        beneficiaryId: req.beneficiaryId,
        nickName: req.nickName,
        relationship: req.relationship,
        citizenship: req.citizenship,
        identity: req.identity,
        mobile: req.mobile,
        address: req.address,
        city: req.city,
        firstName: req.firstName,
        fatherName: req.fatherName,
        lastName: req.lastName,
        dob: req.dob,
      },
      // TODO: fix this type
      moneyTransferOperators: req.moneyTransferOperators,
    };
  }

  editBeneficiaryRes(res: any): * {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  ConfirmBeneficiaryReq(req: ConfirmBeneficiaryReqType): any {
    return {
      customerMobileNumber: req.customerMobileNumber,
      beneficiaryID: req.beneficiaryID,
      beneficiaryAccount: req.beneficiaryAccount,
      beneficiaryType: req.beneficiaryType,
      beneficiaryName: req.beneficiaryName,
    };
  }

  ConfirmBeneficiaryRes(
    res: any
  ): {body: ConfirmBeneficiaryResType} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
        requestId: header?.requestId ?? body?.requestId,
      };
    }

    const requestId = header?.requestId ?? body?.requestId;

    return {
      withError: false,
      body: {
        requestId,
      },
      requestId,
    };
  }

  AmendBeneficiaryReq(req: AmendBeneficiaryReqType): any {
    return {
      AMLReferenceId: req.AMLReferenceId,
      beneficiaryId: req.beneficiaryId,
      citizenship: req.citizenship,
      dateOfBirth: req.dateOfBirth,
      firstName: req.firstName,
      lastName: req.lastName,
      middleName: req.middleName,
    };
  }

  AmendBeneficiaryRes(
    res: any
  ): {body: AmendBeneficiaryResType} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {status: body.status},
    };
  }

  GetMTOsOffersReq(req: GetMTOsOffersReqType): any {
    return {
      countryIso3Code: req.countryCode,
      currencyIso3Code: req.currency,
      deliveryOptionCode: req.deliveryOption,
    };
  }

  GetMTOsOffersRes(res: any): {body: GetMTOsOffersResType} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {mtoOffers: body.mtoOffers},
    };
  }

  GetSupportedMTOsReq(req: GetSupportedMTOsReqType): any {
    return {
      countryCode: req.countryCode,
      currency: req.currency,
      deliveryOption: req.deliveryOption,
      journeyType: req.journeyType,
      bankCode: req.bankCode,
    };
  }

  GetSupportedMTOsRes(
    res: any
  ): {body: GetSupportedMTOsResType} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        mtos: body.mtos,
        mtosMetadata: body.mtosMetadata,
        defaultMto: body.defaultMto,
      },
    };
  }

  GetCurrencyMappingReq(req: GetCurrencyMappingReqType): any {
    return {
      isoCode: req.isoCode,
      mappedCode: req.mappedCode,
      mtoType: req.mtoType,
    };
  }

  GetCurrencyMappingRes(
    res: any
  ): {body: GetCurrencyMappingResType} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        isoCode: body.isoCode,
        mappedCode: body.mappedCode,
        mtoType: body.mtoType,
      },
    };
  }

  GetH2HRequiredFieldsReq(req: GetH2HRequiredFieldsReqType): any {
    return {
      bankId: req.bankId,
      country: req.country,
      deliveryOption: req.deliveryOption,
      mtoType: req.mtoType,
    };
  }

  GetH2HRequiredFieldsRes(
    res: any
  ): {body: GetH2HRequiredFieldsResType} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: body.requiredFields.map((field) => {
        return {
          allowableValues: field.allowableValues?.map((x) => {
            if (field.fieldName === 'citizenship') {
              return {
                label:
                  i18n.language === 'ar'
                    ? x.valueDescriptionAr
                    : x.valueDescriptionEn,
                value: x.valueCode,
                displayOrder: x.displayOrder,
              };
            } else {
              return {
                label: i18n.t(`H2H.${x.valueCode}`),
                value: x.valueCode,
                displayOrder: x.displayOrder,
              };
            }
          }),
          displayOrder: field.displayOrder,
          fieldDataType: field.fieldDataType,
          fieldDescriptionAr: field.fieldDescriptionAr,
          fieldDescriptionEn: field.fieldDescriptionEn,
          fieldMaxSize: field.fieldMaxSize,
          fieldMinSize: field.fieldMinSize,
          fieldName: field.fieldName,
          fieldValidation: field.fieldValidation,
        };
      }),
    };
  }

  GetH2HWalletRequiredFieldsReq(req: any): any {
    return {
      countryIso3Code: req.countryIso3Code,
      currencyIso3Code: req.currencyIso3Code,
      deliveryOptionCode: req.deliveryOptionCode,
    };
  }

  GetH2HWalletRequiredFieldsRes(res: any): any {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    try {
      const parsed = JSON.parse(body.mccdReuiredFields.requiredFields);
      const fields = (parsed?.fieldsDetails?.receiver?.fields ?? []).map(
        (field) => ({
          ...field,
          listValue: (field.listValue || []).map((item) => ({
            label: item.displayValue,
            value: item.id,
          })),
        })
      );
      return {
        withError: false,
        body: fields,
      };
    } catch (e) {
      return {
        withError: true,
        errorCode: 'PARSE_ERROR',
        body: null,
      };
    }
  }

  validateBeneficiaryAccountReq(req: ValidateBeneficiaryAccountReqType): any {
    return {
      clientTimestamp: req.clientTimestamp,
      beneficiaryAccountIdentifier: req.beneficiaryAccountIdentifier,
      beneficiaryBankCode: req.beneficiaryBankCode,
      branchCode: req.branchCode,
      beneficiaryAccountName: req.beneficiaryAccountName,
    };
  }

  validateBeneficiaryAccountRes(
    res: any
  ): {body: ValidateBeneficiaryAccountResType} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: body,
    };
  }

  getInternationalBanksReq(req: GetInternationalBanksReqType): any {
    return {
      countryISOCode: req.countryISOCode,
      mappedCountryCode: req.mappedCountryCode,
      mtoType: req.mtoType,
    };
  }

  getInternationalBanksRes(
    res: any
  ): {body: GetInternationalBanksResType} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  getInternationalBankDistrictsReq(
    req: GetInternationalBankBranchesReqType
  ): any {
    return {
      bankId: req.bankId,
      mtoType: req.mtoType,
      limit: 1000,
      offset: 0,
    };
  }

  getInternationalBankDistrictsRes(
    res: any
  ): {body: GetInternationalBankDistrictsResType} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  getInternationalBankBranchesReq(
    req: GetInternationalBankBranchesReqType
  ): any {
    return {
      bankCode: req.bankCode,
      bankId: req.bankId,
      districtCode: req.districtCode,
      id: req.id,
      mtoType: req.mtoType,
      limit: req.limit || 1000,
      offset: req.offset || 0,
    };
  }

  getInternationalBankBranchesFromRoutingCodeRes(
    res: any
  ): {body: any} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  getInternationalBankBranchesRes(
    res: any
  ): {body: GetInternationalBankBranchesResType} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  getFrequentBeneficiariesRes(
    res: any
  ): {body: GetFrequentBeneficiariesResType} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  getCheckBenSanctionedResType(
    res: any
  ): {body: CheckBenSanctionedResType} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        isSanction: body.isSanction,
        sanctionToken: res?.http_header?.xSanctionToken,
      },
    };
  }

  getCheckBenSanctionedReqType(req: CheckBenSanctionedReqType): * {
    return {
      beneficiaryId: req.beneficiaryId,
    };
  }
}

export default BeneficiariesMapping;
