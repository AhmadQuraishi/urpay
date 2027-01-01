import type {APIHeaderType} from 'urpay/utils/types';
import {CallAPITypes} from 'urpay/types';
import GameCenterMapping from './mapping';
import type {PostWalkingDataReqType, AddAttemptsReqType} from './types';

class GameCenterAPI extends GameCenterMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: any;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants: any) {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getLeadersData(numberOfLeaderboardUsers: number): Promise<any> {
    const FUNCTION_URL = `v1/walking-game/leaderboard/users?numberOfLeaderboardUsers=${numberOfLeaderboardUsers}`;
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.GENERAL},
        {},
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.getLeaderboardUsersRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getUserData(): Promise<any> {
    const FUNCTION_URL = 'v1/walking-game/leaderboard/user/details';
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.GENERAL},
        {},
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.getUserDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async checkUserEligibility(): Promise<any> {
    const FUNCTION_URL = 'v1/walking-game/eligibility';
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.GENERAL},
        {},
        msgRqHdr,
        {},
        {},
        false,
        {staleTime: 10000, retry: true},
      );
      return Promise.resolve(this.getUserDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async postUserWalkingData(body: PostWalkingDataReqType): Promise<any> {
    const FUNCTION_URL = 'v1/walking-game/leaderboard/add/user';
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.GENERAL},
        body,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.postWalkingRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async addAttempts(body: AddAttemptsReqType): Promise<any> {
    const FUNCTION_URL = 'v1/consumers/walking-game/attempts';
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'put',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.GENERAL},
        body,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.postWalkingRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCurrentUserData(): Promise<any> {
    const FUNCTION_URL = 'v1/walking-game/leaderboard/user/details';
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.GENERAL},
        {},
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.getUserDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default GameCenterAPI;
