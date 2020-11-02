import API from "./index";
import axios from "axios";
import {Util} from "../util";
import AsyncStorage from "@react-native-community/async-storage";
import type {APIHeaderType, GetWalletDetailsResType, ManageTierReqType, ManageWalletReqType} from "../util/types";
import WalletMngMapping from "./walletMng.mapping";


class WalletManage extends WalletMngMapping {

    validate: (req: Object)=>*;

    constructor(validationFunction, callAPI) {
        super(validationFunction);
        this.CallAPI = callAPI;
    }

    async getWalletDts(walletID:string): Promise<GetWalletDetailsResType> {
        const FUNCTION_URL = `wallets/${walletID}`;
        const apiReqObjectContainer = '';
        const apiResObjectContainer = '';
        const functionCode = '';

        const requestData = this.getWalletDtsReq({mobile, userId, type});
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('get', FUNCTION_URL, apiReqObjectContainer, null, msgRqHdr);
            return Promise.resolve(this.getWalletDtsRes(response, apiResObjectContainer));
        } catch (e) {
            return Promise.reject(e);
        }
    }


}


