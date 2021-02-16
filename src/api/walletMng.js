// @flow
import WalletMngMapping from './walletMng.mapping';
import type {GetTerminalDisplayReqType, GetTierDetailsReqType, WalletManageReqType} from './walletMng.types';
import {Util} from '../util';
import type {APIConstantsInterface} from './_constants.types';


class WalletManage extends WalletMngMapping {

    validate: (req: Object)=>*;
    CONSTANTS: APIConstantsInterface;

    constructor(validationFunction: any, callAPI: any, Constants): any {
        super(validationFunction);
        this.CallAPI = callAPI;
        this.CONSTANTS = Constants;
    }

    async getWalletDts(req: WalletManageReqType): Promise<*> {
        const FUNCTION_URL = `v1/wallets/${req.walletId}`;

        const requestData = {};
        const msgRqHdr: * = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.WALLET,
            }, null, msgRqHdr);
            return Promise.resolve(this.getWalletDtsRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async getTerminalDisplay(req: GetTerminalDisplayReqType): Promise<any> {
        const FUNCTION_URL = `v1/terminals/${req.terminalId}/display-profile`;

        const requestData = this.getTerminalDisplayReqMapping(req);
        const msgRqHdr: * = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.WALLET,
            }, null, msgRqHdr, requestData);
            return Promise.resolve(this.getTerminalDisplayResMapping(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async getTierDetails(req: GetTierDetailsReqType): Promise<any> {
        const FUNCTION_URL = `v1/tiers/${req.tierId}`;

        const requestData = this.getTierDetailsReqMapping(req);
        const msgRqHdr: * = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.WALLET,
            }, null, msgRqHdr, requestData);
            return Promise.resolve(this.getTierDetailsResMapping(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


}

export default WalletManage;


