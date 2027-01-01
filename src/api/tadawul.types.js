// @flow

import type {APIResponseType} from '../util/types';

export interface TadawulInterface {
  getPortfolios(): Promise<{body: GetPortfoliosResType} & APIResponseType>;
  getPortfolioDetails(
    portfolioId: string
  ): Promise<{body: GetPortfolioDetailsResType} & APIResponseType>;
}

export type GetPortfoliosResType = {
  portfoliosList: {
    portfolioNumber: 'string',
  }[],
};

export type GetPortfolioDetailsResType = {
  totalValue: string,
  totalCash: string,
  listOfStocks: [
    {
      stockName: string,
      stockSymbol: string,
      numberofshares: string,
      stocklastprice: string,
      marketValue: string,
      profitLoss: string,
      averageCost: string,
    },
  ],
};
