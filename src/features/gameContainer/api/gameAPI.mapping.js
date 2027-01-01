import type {
  APIResponseStructureType,
  APIResponseType,
} from 'urpay/utils/types';

import type {
  LeaderboardUserType,
  UserDetailsType,
  EligibilityResType,
} from './gameAPI.types';

class TMMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  GetLeaderboardUsersRes(
    res: any
  ): {data: LeaderboardUserType[] | null} & APIResponseType {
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
    return body.leaderboardUsers;


}

  GetUserDetailsRes(
    res: any
  ): {data: UserDetailsType | null} & APIResponseType {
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
    return {...body,  withError: false};
  }

  postWalkingRes(
    res: any
  ): {data: EligibilityResType | null} & APIResponseType {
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
