// @flow
import axios from 'axios';
import API from './index';
import {GENERAL_ISSUE_CUSTOM, INTERNET_CONNECTION_FAILED} from "./_APIErrorCodes";
import {Util} from "../util";
import AuthenticationMapping from "./authentication.mapping";
import {call} from "react-native-reanimated";
import type {APIHeaderType} from "../util/types";
import type {
    ConfirmAbsherConsumerVerificationReqType,
    ConfirmARBConsumerVerificationReqType,
    ConsumerOnBoardingReqType,
    ExecuteYakeenConsumerVerificationReqType,
    InitiateAbsherConsumerVerificationReqType, InitiateARBConsumerVerificationReqType,
    LoginReqType, UpdateKYCReqType
} from "./_types";


class Authentication extends AuthenticationMapping {

    CallAPI: *;

    constructor(validationFunction, callAPI) {
        super(validationFunction);
        this.CallAPI = callAPI;
    }

    async login(req: LoginReqType): * {
        const FUNCTION_URL = 'login';

        const requestData = this.loginMappingReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.loginMappingRes(response));
        } catch (e) {
            return Promise.reject(e);
        }

    }

    async consumerOnBoarding(req: ConsumerOnBoardingReqType): * {
        const FUNCTION_URL = 'registration';

        const requestData = this.consumerOnBoardingReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.consumser(response));
        } catch (e) {
            return Promise.reject(e);
        }

    }


    //todo waiting for BE team to provide specification
    async preLogin(req: { mobile: string, poiNum: string }): * {
        const FUNCTION_URL = 'preLogin';

        const requestData = this.loginMappingReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.loginMappingRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async initiateAbsherConsumerVerification(req: InitiateAbsherConsumerVerificationReqType): * {
        const FUNCTION_URL = `${req.consumerId}/id-verification/absher/initiate`;

        const requestData = {}
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.initiateAbsherConsumerVerificationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async confirmAbsherConsumerVerification(req: ConfirmAbsherConsumerVerificationReqType): * {
        const FUNCTION_URL = `${req.consumerId}/id-verification/absher/confirm`;

        const requestData = this.confirmAbsherConsumerVerificationReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.confirmAbsherConsumerVerificationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async initiateARBConsumerVerification(req: InitiateARBConsumerVerificationReqType): * {
        const FUNCTION_URL = `${req.consumerId}/id-verification/rajhi/initiate`;

        const requestData = this.initiateARBConsumerVerificationReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.initiateARBConsumerVerificationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async confirmARBConsumerVerification(req: ConfirmARBConsumerVerificationReqType): * {
        const FUNCTION_URL = `${req.consumerId}/id-verification/rajhi/confirm`;

        const requestData = this.confirmARBConsumerVerificationReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.confirmARBConsumerVerificationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


    async executeYakeenConsumerVerification(req: ExecuteYakeenConsumerVerificationReqType): * {
        const FUNCTION_URL = `${req.consumerId}/id-verification/yakeen`;

        const requestData = this.confirmARBConsumerVerificationReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.confirmARBConsumerVerificationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async updateKYC(req: UpdateKYCReqType): * {
        const FUNCTION_URL = `${req.consumerId}/kyc`;

        const requestData = this.updateKYCReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.confirmARBConsumerVerificationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }
}

export default Authentication

