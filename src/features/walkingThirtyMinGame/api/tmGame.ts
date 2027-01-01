import type {APIConstantsInterface} from 'urpay/api/_constants.types';
import {CallAPITypes} from 'urpay/types';
import type {APIHeaderType} from 'urpay/utils/types';
import TMMapping from './tmGame.mapping';
import analyticsService from 'src/firebase/firebaseAnalytics/analytics';

class TMGameAPI extends TMMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getLeadersData(number: number): any {
    const FUNCTION_URL = `v1/walking-game/leaderboard/users?numberOfLeaderboardUsers=${number}`;
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GENERAL,
        },
        {},
        msgRqHdr,
        {}
      );

      return Promise.resolve(this.GetLeaderboardUsersRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getUserData(): any {
    const FUNCTION_URL = 'v1/walking-game/leaderboard/user/details';
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GENERAL,
        },
        {},
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.GetUserDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async checkEligibility(): any {
    const FUNCTION_URL = 'v1/walking-game/eligibility';
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GENERAL,
        },
        {},
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.GetUserDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async postUserWalkingData(body, analyticsUserData): any {
    const FUNCTION_URL = 'v1/walking-game/leaderboard/add/user';
    const msgRqHdr: APIHeaderType = {};
    const data = {score: body.kilometersWalked};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GENERAL,
        },
        data,
        msgRqHdr,
        {}
      );
      analyticsService.logEvent('walking30_score', {
        steps: body.numberOfSteps,
        distancd: body.kilometersWalked,
        calories: body.caloriesBurned,
        ...analyticsUserData,
      });
      return Promise.resolve(this.postWalkingRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default TMGameAPI;
