import type {
  LeaderboardUserType,
  UserDetailsType,
  PostWalkingDataResType,
} from './types';

type APIResponseType = {
  withError: boolean;
  errorCode?: string;
};

class GameCenterMapping {
  validate: (header: any) => string | null;

  constructor(validateFun: (header: any) => string | null) {
    this.validate = validateFun;
  }

  getLeaderboardUsersRes(
    res: any,
  ): LeaderboardUserType[] | (APIResponseType & {leaderboardUsers: []}) {
    return res.body.leaderboardUsers;
  }

  getUserDetailsRes(
    res: any,
  ): (UserDetailsType & {withError: false}) | (APIResponseType & {body: null}) {
    const validate = this.validate(res.header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }
    return {...res.body, withError: false};
  }

  postWalkingRes(
    res: any,
  ): PostWalkingDataResType | (APIResponseType & {body: null}) {
    const validate = this.validate(res.header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null} as PostWalkingDataResType & {body: null};
    }
    return res.body;
  }
}

export default GameCenterMapping;
