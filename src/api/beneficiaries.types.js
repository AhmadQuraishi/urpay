// @flow
import type {APIResponseType, WalletTypes} from '../util/types';

export interface BeneficiariesInterface {
    getBeneficiaries(req: GetBeneficiariesReqType): Promise<{ body: GetBeneficiariesResType } & APIResponseType>,

    createBeneficiary(req: CreateBeneficiaryReqType): Promise<{ body: CreateBeneficiaryResType } & APIResponseType>,

    deleteBeneficiary(req: DeleteBeneficiaryReqType): Promise<{ body: DeleteBeneficiaryResType } & APIResponseType>,

    validateBeneficiary(req: ValidateBeneficiaryReqType): Promise<{ body: ValidateBeneficiaryResType } & APIResponseType>,

    getBeneficiaryDetails(req: GetBeneficiaryDetailsReqType): Promise<{ body: GetBeneficiaryDetailsResType } & APIResponseType>,

}

export type GetBeneficiariesReqType = {
    limit: number,
    offset: number,
    type: string,
}

export type BeneficiaryDetails = {
    fullName: string,//this field added from our side and it contain the showing name
    accountHolderName: string,
    bankCode: string,
    bankName: string,
    branchCode: string,
    branchName: string,
    iban: string,
    id: string,
    mobile: string,
    nickName: string,
    partyId: string,
    relationship: string,
    deliveryOption:string,
    status: string,
    type: string,
    userId: string
}
export type GetBeneficiariesResType = {
    count: number,
    beneficiariesList: BeneficiaryDetails[]
}

export type CreateBeneficiaryReqType = {
    accountHolderName: string,
    address: string,
    bankId: string,
    branchCode: string,
    branchName: string,
    citizenship: string,
    city: string,
    countryCode: string,
    countryOfBirth: string,
    currency: string,
    dob: string,
    fatherName: string,
    firstName: string,
    grandFatherName: string,
    idIssuanceCountry: string,
    idNumber: string,
    idType: string,
    lastName: string,
    occupation: string,
    otherRelationship: string,
    purposeOfTransaction: string,
    receiverPhoneCountryCode: string,
    agentId?: string,
    dynamicFields: {
        keyValuePair: { fieldName: string, fieldValue: string }[]
    },
    iban: string,
    mobile: string,
    nickName: string,
    relationship: string,
    deliveryOption: string,
    type: string
}

export type CreateBeneficiaryResType = {
    id: string
}


export type DeleteBeneficiaryReqType = {
    id: string
}

export type DeleteBeneficiaryResType = {}

export type ValidateBeneficiaryReqType = {
    accountHolderName: string,
    bankId: string,
    branchCode: string,
    branchName: string,
    iban: string,
    mobile: string,
    nickName: string,
    relationship: string,
    type: string
}

export type ValidateBeneficiaryResType = {}


export type GetBeneficiaryDetailsReqType = {
    beneficiaryId: string,
}

export type GetBeneficiaryDetailsResType = {
    fullName: string,//this field added from our side and it contain the showing name
    accountHolderName: string,
    bankCode: string,
    bankName: string,
    branchCode: string,
    branchName: string,
    iban: string,
    id: string,
    mobile: string,
    nickName: string,
    partyId: string,
    status: string,
    type: string,
    userId: string,
    address: string,
    citizenship: string,
    city: string,
    countryCode: string,
    countryOfBirth: string,
    currency: string,
    dob: string,
    fatherName: string,
    firstName: string,
    grandFatherName: string,
    idIssuanceCountry: string,
    idNumber: string,
    idType: string,
    lastName: string,
    occupation: string,
    otherRelationship: string,
    purposeOfTransaction: string,
    deliveryOption: string,
    agentId?: string,
    dynamicFields: { fieldName: string, fieldValue: string }[]
}



