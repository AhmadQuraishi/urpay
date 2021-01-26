// @flow
import type {APIResponseType, WalletTypes} from '../util/types';

export interface BeneficiariesInterface {
    getBeneficiaries(req: GetBeneficiariesReqType): Promise<{ body: GetBeneficiariesResType } & APIResponseType>,


}

export type GetBeneficiariesReqType = {
    limit: number,
    offset: number,
    type: string,
}

export type GetBeneficiariesResType = {
    count: number,
    beneficiariesList: {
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
    }
}

