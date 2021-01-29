// @flow
import type {APIResponseType, WalletTypes} from '../util/types';

export interface BeneficiariesInterface {
    getBeneficiaries(req: GetBeneficiariesReqType): Promise<{ body: GetBeneficiariesResType } & APIResponseType>,

    createBeneficiary(req: GetBeneficiariesReqType): Promise<{ body: CreateBeneficiaryResType } & APIResponseType>,

    deleteBeneficiary(req: DeleteBeneficiaryReqType): Promise<{ body: DeleteBeneficiaryResType } & APIResponseType>,


}

export type GetBeneficiariesReqType = {
    limit: number,
    offset: number,
    type: string,
}

export type GetBeneficiariesResType = {
    count: number,
    beneficiariesList: {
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
        status: string,
        type: string,
        userId: string
    }[]
}

export type CreateBeneficiaryReqType = {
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



