// @flow
import SharedMapping from 'src/api/index.mapping';
import {getUserWallets} from 'src/redux/redux.selectors';
import type {APIResponseT} from 'src/api/index.types';
import type {
  GetGameCashbackOptionsReqType,
  GetGameCashbackOptionsResType,
  GetGamePrizeOptionsResType,
  GetTransactionsGamesReq,
  GetTransactionsGamesResType,
  PlayPrizeGameResType,
  PlayTransactionGameReqType,
  PlayTransactionGameResType,
  TransactionGameInterface,
  GetGamePrizeOptionsReqType
} from 'src/features/transactionsGame/api/types';
import type {CallAPITypes} from 'src/types';

import {RootReducer} from '../../../../App';

class TransactionsGame
  extends SharedMapping
  implements TransactionGameInterface
{
  CallAPI: CallAPITypes;
  CONSTANTS: any;

  constructor(
    validationFunction: any,
    callAPI: CallAPITypes,
    Constants: any
  ): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getTransactionsGames(
    req: GetTransactionsGamesReq,
    config?: {cancelToken: string},
    invalidateCache: boolean = false
  ): APIResponseT<GetTransactionsGamesResType> {
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: 'v1/cashback-game/transaction/reward/list',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        {},
        req,
        config,
        invalidateCache
      );
      return Promise.resolve(
        this.apiResponseHandler<GetTransactionsGamesResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getGameCashbackOptions(
    req: GetGameCashbackOptionsReqType
  ): APIResponseT<GetGameCashbackOptionsResType> {
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: `v1/cashback-game/transaction/reward/options/${req.gameId}`,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<GetGameCashbackOptionsResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async playCashbackGame(
    body: PlayTransactionGameReqType
  ): APIResponseT<PlayTransactionGameResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v1/cashback-game/transaction/reward/play',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        body
      );
      return Promise.resolve(
        this.apiResponseHandler<PlayTransactionGameResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getPrizeOptions( req:GetGamePrizeOptionsReqType): APIResponseT<GetGamePrizeOptionsResType> {
    try {
      const response = await this.CallAPI(
      'get', 
      {
        url: 'v1/cashback-game/transaction/prize/options',
        type: this.CONSTANTS.API_URL_TYPES.WALLET,
      },
      {},
      {},
      req
      );
      return Promise.resolve(
        this.apiResponseHandler<GetGamePrizeOptionsResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async playPrizeGame(req): APIResponseT<PlayPrizeGameResType> {
    try {
      const wallets = getUserWallets(RootReducer.getState());
      const body = {walletNumber: wallets[0].id, prizeId: req.prizeId};
      const response = await this.CallAPI(
        'post',
        {
          url: 'v1/cashback-game/transaction/prize/play',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        body
      );
      return Promise.resolve(
        this.apiResponseHandler<PlayPrizeGameResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default TransactionsGame;
