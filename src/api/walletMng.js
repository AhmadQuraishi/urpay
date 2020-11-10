import WalletMngMapping from "./walletMng.mapping";


class WalletManage extends WalletMngMapping {

    validate: (req: Object)=>*;

    constructor(validationFunction, callAPI) {
        super(validationFunction);
        this.CallAPI = callAPI;
    }

    async getWalletDts(walletID: string): Promise<*> {
        const FUNCTION_URL = `wallets/${walletID}`;

        const requestData = this.getWalletDtsReq({mobile, userId, type});
        const msgRqHdr: * = {}

        try {
            const response = await this.CallAPI('get', FUNCTION_URL, null, msgRqHdr);
            return Promise.resolve(this.getWalletDtsRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

}


