import type {
  APIResponseStructureType,
  APIResponseType,
  EligibilityType
} from 'urpay/utils/types';

import type {LeaderboardUserType, UserDetailsType} from './tmGame.types'
import { calculateStepsAndCalories } from '../utils';

class TMMapping {

  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  GetLeaderboardUsersRes(
    res: any
  ): { data: LeaderboardUserType[] | null } & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = null;
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        leaderboardUsers: [],
      };
    }
    const leaderboardUsers= body?.leaderboardUsers?.map?.(item=>{
      return{...item,kilometersWalked:item?.score/1000}
    })
    return leaderboardUsers;
  }

  GetUserDetailsRes(
    res: any
  ): { data: UserDetailsType | null } & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
   const data = calculateStepsAndCalories(body.score)
    return { 
    numberOfSteps: data.steps,
    caloriesBurned: data.calories,
    currentRank: body.currentRank,
    kilometersWalked: body?.score/1000,
    isEligible:body.isEligible,
    remainingAttempts:body.remainingAttempts,
    usedAttempts:body.usedAttempts,
  }
  }

  GetCheckEligibility(
    res: any
  ): { data: EligibilityType | null } & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return body;
  }
  postWalkingRes(
    res: any
  ): { data: EligibilityType | null } & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return body;
  }
}

export default TMMapping;
