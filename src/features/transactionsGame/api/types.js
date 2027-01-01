// @flow
import type {APIResponseT} from 'src/api/index.types';

export interface TransactionGameInterface {
  getTransactionsGames(
    GetTransactionsGamesReq,
    {cancelToken: string},
    invalidateCache?: boolean
  ): APIResponseT<GetTransactionsGamesResType>;

  getGameCashbackOptions(
    req: GetGameCashbackOptionsReqType
  ): APIResponseT<GetGameCashbackOptionsResType>;

  playCashbackGame(
    req: PlayTransactionGameReqType
  ): APIResponseT<PlayTransactionGameResType>;

  getPrizeOptions(req:GetGamePrizeOptionsReqType): APIResponseT<GetGamePrizeOptionsResType>;

  playPrizeGame(): APIResponseT<PlayPrizeGameResType>;
}

export type GetTransactionsGamesReq = {
  limit: number,
  offset: number,
  status: 'PENDING' | 'EXPIRED',
  fromDate: string,
  toDate: string,
  sortDirectionList?: 'ASC' | 'DESC',
  sortByList?: 'transactionDatetime' | 'rewardExpiryDatetime',
  prizeSortByList?:'createAndUpdateDetails.createDate'|'prizeExpiryDateTime'
};

export type TransactionGameType = {
  acquirerCountry: string,
  cardProduct: string,
  createAndUpdateDetails: {
    createDate: string,
    createUser: string,
    updateDate: string,
    updateUser: string,
  },
  id: string,
  maxAttempts: number,
  mcc: string,
  merchantName: string,
  partyId: string,
  playedCount: number,
  remainingCount: number,
  reminderSentAt: string,
  rewardExpiryDatetime: string,
  rewardType: 'CASHBACK',
  rewardValueType: 'FIXED' | 'PERCENTAGE',
  status: PrizeStatus,
  tierId: string,
  totalRewardValue: number,
  transactionAmount: number,
  transactionChannel: string,
  transactionCurrency: string,
  transactionDatetime: string,
  transactionId: string,
  transactionRequestType: string,
  transactionScheme: string,
  transactionType: string,
  vpan: string,
  walletNumber: string,
  walletType: string,
};

export type PrizeStatus =
  | 'CLAIMED'
  | 'COMPLETED'
  | 'EXPIRED'
  | 'PENDING'
  | 'IN_PROGRESS'
  | 'CANCELLED';

type CreateAndUpdateDetails = {
  createDate: string,
  createUser: string,
  updateDate: string,
  updateUser: string,
};

type MonthDetails = {
  leapYear: boolean,
  month: string,
  monthValue: number,
  year: number,
};

type BasePrize = {
  amountWon: number,
  claimedAt: string,
  createAndUpdateDetails: CreateAndUpdateDetails,
  eligibleFrom: string,
  month: MonthDetails,
  partyId: string,
  playedAt: string,
  prizeExpiryDateTime: string,
  prizeSpendingThreshold: number,
  reminderSentAt: string,
  status: PrizeStatus,
};

export type PrizeGameType = BasePrize & {
  id: string,
};

export type PrizeGameFields = BasePrize & {
  eligibleTransactionsCount: number,
  isEligible: boolean,
  totalSpentAmount: number,
  currentPrizeGameId: string,
  prizeGameAttempts: number,
};

export type GetTransactionsGamesResType = PrizeGameFields & {
  count: number,
  prizeList: PrizeGameType[],
  eligibleTransactions: TransactionGameType[],
};

export type GetGameCashbackOptionsReqType = {
  gameId: string,
};

export type GetGameCashbackOptionsResType = {
  cashBackPercentages: number[],
  rewardType: 'CASHBACK',
};

export type PlayTransactionGameReqType = {
  gameId: string,
};

export type PlayTransactionGameResType = {
  attemptDetails: {
    attemptNumber: number,
    gameId: string,
    id: string,
    playedAt: string,
    rewardConfigId: string,
    rewardValueWon: number,
  },
  coreTransactionId: string,
  maxAttempts: number,
  remainingCount: number,
  rewardType: 'CASHBACK',
  rewardValueType: 'FIXED' | 'PERCENTAGE',
  totalRewardValue: number,
};

export type GetGamePrizeOptionsResType = {
  prizeAmounts: number[],
};
export type GetGamePrizeOptionsReqType = {
  eligibleTransactionGameId: String,
};

export type PrizeTransferType = 'AUTOMATIC' | 'MANUAL';

export type PlayPrizeGameResType = {
  amountWon: number,
  transferType: PrizeTransferType,
  prizeStatus: 'CLAIMED' | 'EXPIRED' | 'NO_PRIZE' | 'PENDING' | 'PLAYED',
};
