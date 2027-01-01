/**
 * Beneficiaries API Mapping
 *
 * Copy of src/api/beneficiaries.mapping.js for v2 transfers API.
 * Request/response mapping for beneficiaries, MTOs, banks, etc.
 */

import type {APIResponseStructureType, APIResponseType} from 'src/types/utils';
import i18n from 'src/i18next/i18n';
import _ from 'lodash';
import type {
  AmendBeneficiaryReqType,
  AmendBeneficiaryResType,
  CheckBenSanctionedReqType,
  CheckBenSanctionedResType,
  ConfirmBeneficiaryReqType,
  ConfirmBeneficiaryResType,
  CreateBeneficiaryReqType,
  CreateBeneficiaryResType,
  DeleteBeneficiaryReqType,
  DeleteBeneficiaryResType,
  EditBeneficiaryDetailsReqType,
  GetBankFromIFSCReq,
  GetBeneficiariesReqType,
  GetBeneficiariesResType,
  GetBeneficiaryDetailsReqType,
  GetBeneficiaryDetailsResType,
  GetFrequentBeneficiariesResType,
  GetInternationalBankBranchesReqType,
  GetInternationalBankBranchesResType,
  GetInternationalBankDistrictsResType,
  GetInternationalBanksReqType,
  GetInternationalBanksResType,
  ValidateBeneficiaryAccountReqType,
  ValidateBeneficiaryAccountResType,
  ValidateBeneficiaryReqType,
  ValidateBeneficiaryResType,
  ValidateInternationalBeneficiaryResType,
} from './Beneficiaries.types';

class BeneficiariesMapping {
  validate: (res: APIResponseStructureType) => string | null;

  constructor(validateFun: (res: APIResponseStructureType) => string | null) {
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
      return {withError: true, errorCode: validate, body: null};
    }
    return {
      withError: false,
      body: {
        count: body.count,
        beneficiariesList:
          body.count === 0
            ? []
            : body.beneficiaries.map((x: any) => ({
                bankName:
                  i18n.language === 'ar'
                    ? x.bank?.bankNameAr
                    : x.bank?.bankNameEn,
                ...x,
              })),
      },
    };
  }

  createBeneficiaryReq(req: CreateBeneficiaryReqType): any {
    return {
      beneficiary: req.beneficiary,
      moneyTransferOperators: req.moneyTransferOperators,
      arbBeneficiaryValidation: req.arbBeneficiaryValidation
        ? {clientTimestamp: new Date().toISOString(), ...req.arbBeneficiaryValidation}
        : undefined,
    };
  }

  validateInternationalBeneficiaryResponse(res: any): {
    body: ValidateInternationalBeneficiaryResType | null;
  } & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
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
      return {withError: true, errorCode: validate, body: null};
    }
    return {
      withError: false,
      body: {
        id: body.beneficiaryId,
        status: body.status,
        requestId: header?.requestId,
      },
    };
  }

  deleteBeneficiaryReq(req: DeleteBeneficiaryReqType): any {
    return {beneficiaryId: req.id};
  }

  deleteBeneficiaryRes(
    res: any
  ): {body: DeleteBeneficiaryResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {withError: false, body: {}};
  }

  validateBeneficiaryReq(req: ValidateBeneficiaryReqType): any {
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
      return {withError: true, errorCode: validate, body: null};
    }
    return {withError: false, body: {}};
  }

  getBankFromIFSCReq(req: GetBankFromIFSCReq): any {
    return {routingCode: req.ifscCode?.toUpperCase()};
  }

  getBankFromIFSCRes(res: any): any {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {withError: false, body};
  }

  getBeneficiaryDetailsReq(_req: GetBeneficiaryDetailsReqType): any {
    return {};
  }

  getBeneficiaryDetailsRes(
    res: any
  ): {body: GetBeneficiaryDetailsResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    const accountNumber = body.moneyTransferOperators?.moneyGram?.dynamicFields?.keyValuePair?.find(
      (v: any) => Object.keys(v)[0] === 'accountNumber'
    );
    return {
      withError: false,
      body: {
        postalCode: body.beneficiary?.postalCode,
        streetName: body.beneficiary?.streetName,
        previouslyDealtWithBeneficiary: body.beneficiary?.previouslyDealtWithBeneficiary,
        countrySelectionReason: body.beneficiary?.countrySelectionReason,
        relationType: body.beneficiary?.relationType,
        accountHolderName: body.beneficiary?.accountHolderName,
        address: body.beneficiary?.address,
        AMLReferenceId: body.beneficiary?.amlReferenceId,
        bankName:
          i18n.language === 'ar'
            ? body.beneficiary?.bank?.bankNameAr
            : body.beneficiary?.bank?.bankNameEn,
        bankId: body.beneficiary?.bankId,
        bankCode: body.beneficiary?.bank?.bankCode,
        beneficiaryId: body.beneficiary?.beneficiaryId,
        citizenship: body.beneficiary?.citizenship,
        city: body.beneficiary?.city,
        countryCode: body.beneficiary?.countryCode,
        countryOfBirth: body.beneficiary?.countryOfBirth,
        dob: body.beneficiary?.dob,
        fatherName: body.beneficiary?.fatherName,
        firstName: body.beneficiary?.firstName,
        grandFatherName: body.beneficiary?.grandFatherName,
        iban: body.beneficiary?.iban,
        identity: body.beneficiary?.identity,
        isLocal: body.beneficiary?.isLocal,
        lastName: body.beneficiary?.lastName,
        mobile:
          body.beneficiary?.mobile === null ? undefined : body.beneficiary?.mobile,
        moneyTransferOperators: body.beneficiary?.moneyTransferOperators,
        nickName: body.beneficiary?.nickName,
        partyId: body.beneficiary?.partyId,
        receiverCurrency: body.beneficiary?.receiverCurrency,
        receiverPhoneCountryCode: body.beneficiary?.receiverPhoneCountryCode,
        relationship: body.beneficiary?.relationship,
        status: body.beneficiary?.status,
        tanentId: body.beneficiary?.tanentId,
        deliveryOption: body.beneficiary?.deliveryOption,
        updatesNeeded: body?.beneficiary?.updatesNeeded,
        moneyGram: {
          iban: body.moneyTransferOperators?.moneyGram?.iban,
          accountNumber: accountNumber ? accountNumber['accountNumber'] : undefined,
          deliveryOption: body.moneyTransferOperators?.moneyGram?.deliveryOption,
          agentId: body.moneyTransferOperators?.moneyGram?.agentId,
          occupation: body.moneyTransferOperators?.moneyGram?.occupation,
          purposeOfTransaction: body.moneyTransferOperators?.moneyGram?.dynamicFields?.keyValuePair?.find(
            (v: any) => _.has(v, 'purposeOfTransaction')
          ),
          dynamicFields:
            body.moneyTransferOperators?.moneyGram?.dynamicFields?.keyValuePair?.map(
              (x: any) => x
            ) || [],
        },
        hostToHost:
          body.moneyTransferOperators?.hostToHost == null
            ? null
            : {
                ...body.moneyTransferOperators?.hostToHost,
                transactionRequestType:
                  ({
                    WILL_CALL: 'H2H_CASH',
                    BANK_DEPOSIT: 'H2H_ACCOUNT_DEPOSIT',
                    DIRECT_TO_ACCT: 'H2H_WALLET_TRANSFER',
                  } as Record<string, string>)[
                    body.moneyTransferOperators?.hostToHost?.deliveryOption
                  ] ?? body.moneyTransferOperators?.hostToHost?.deliveryOption,
              },
        transfast:
          body.moneyTransferOperators?.transfast == null
            ? null
            : {...body.moneyTransferOperators?.transfast},
        westernUnion: body.moneyTransferOperators?.westernUnion ?? undefined,
        ria: body.moneyTransferOperators?.ria ?? undefined,
        // Original structured API data (used by adapters for edit/replace flows)
        _beneficiary: body.beneficiary,
        _moneyTransferOperators: body.moneyTransferOperators,
      },
    };
  }

  editBeneficiaryReq(req: EditBeneficiaryDetailsReqType): any {
    return {
      beneficiary: req.beneficiary,
      moneyTransferOperators: req.moneyTransferOperators,
    };
  }

  editBeneficiaryRes(res: any): any {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {withError: false, body};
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
  ): {body: ConfirmBeneficiaryResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {withError: false, body: {requestId: header?.requestId}};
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
  ): {body: AmendBeneficiaryResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {withError: false, body: {status: body.status}};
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
  ): {body: ValidateBeneficiaryAccountResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {withError: false, body};
  }

  getInternationalBanksReq(req: GetInternationalBanksReqType): any {
    return {
      countryISOCode: req.countryISOCode,
      mappedCountryCode: req.mappedCountryCode,
      mtoType: req.mtoType,
    };
  }

  getInternationalBanksRes(res: any): any {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {withError: false, body};
  }

  getInternationalBankDistrictsReq(req: GetInternationalBankBranchesReqType): any {
    return {
      bankId: req.bankId,
      mtoType: req.mtoType,
      limit: 1000,
      offset: 0,
    };
  }

  getInternationalBankDistrictsRes(res: any): any {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {withError: false, body};
  }

  getInternationalBankBranchesReq(req: GetInternationalBankBranchesReqType): any {
    return {
      bankCode: req.bankCode,
      bankId: req.bankId,
      districtCode: req.districtCode,
      id: req.id,
      mtoType: req.mtoType,
      limit: req.limit ?? 1000,
      offset: req.offset ?? 0,
    };
  }

  getInternationalBankBranchesRes(res: any): any {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {withError: false, body};
  }

  getFrequentBeneficiariesRes(res: any): {
    body: GetFrequentBeneficiariesResType | null;
  } & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {withError: false, body};
  }

  getCheckBenSanctionedResType(
    res: any
  ): {body: CheckBenSanctionedResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {
      withError: false,
      body: {
        isSanction: body.isSanction,
        sanctionToken: res?.http_header?.xSanctionToken,
      },
    };
  }

  getCheckBenSanctionedReqType(req: CheckBenSanctionedReqType): any {
    return {beneficiaryId: req.beneficiaryId};
  }

}

export default BeneficiariesMapping;
