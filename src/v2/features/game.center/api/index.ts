import API from 'urpay/api';

/**
 * Game Center API — thin typed wrapper around the global API.API_Calls.GameContainer
 * that re-uses the already-registered call infrastructure.
 */
const gameCenterAPI = {
  getLeadersData: (limit: number) =>
    API.API_Calls.GameContainer.getLeadersData(limit),

  getUserData: () =>
    API.API_Calls.GameContainer.getUserData(),

  checkUserEligibility: () =>
    API.API_Calls.GameContainer.checkUserEligibility(),

  postUserWalkingData: (body: {score: number}, analyticsUserData?: any) =>
    API.API_Calls.GameContainer.postUserWalkingData(body, analyticsUserData),

  addAttempts: (body: {transactionReferenceNumber: string}) =>
    API.API_Calls.GameContainer.addAttempts(body),
};

export default gameCenterAPI;
