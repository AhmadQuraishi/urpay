import type {APIResponseType} from '../util/types';

//======================== Class Interface ==============================

export interface DonationsInterface {
  joodFundTransferValidation(
    req: JoodFundTransferValidationReqType,
  ): Promise<{body: JoodFundTransferValidationResType} & APIResponseType>;
  joodFundTransferExecute(
    req: JoodFundTransferExecuteReqType,
  ): Promise<{body: JoodFundTransferExecuteResType} & APIResponseType>;
}

//========================================================================
export type JoodFundTransferValidationReqType = {
  amount: {
    currency: string,
    value: number,
  },
  sourceWalletNumber: string,
  charityId: string,
  donationType: string,
};
export type JoodFundTransferValidationResType = {
  fees: {
    category: string,
    feeAmount: {
      currency: string,
      value: number,
    },
    isVisible: boolean,
    mode: string,
    percentage: number,
    type: string,
    vatAmount: {
      currency: string,
      value: number,
    },
  }[],
};

export type JoodFundTransferExecuteReqType = {
  amount: {
    currency: string,
    value: number,
  },
  sourceWalletNumber: string,
  charityId: string,
  donationType: string,
};

export type JoodFundTransferExecuteResType = {
  fees: {
    category: string,
    feeAmount: {
      currency: string,
      value: number,
    },
    isVisible: boolean,
    mode: string,
    percentage: number,
    type: string,
    vatAmount: {
      currency: string,
      value: number,
    },
  }[],
  sourceWalletDebitAmount: {
    currency: string,
    value: number,
  },
  transactionDateAndTime: string,
  transactionReferenceId: string,
};

export type CashBackDonationPreferencesReqType = {};

export type CashBackDonationPreferencesResType = {
  cashbackDonationPreferences: {
    cashbackDonation: boolean,
    createDate: string,
    donationId: string,
    partyId: string,
    productId: string,
    updateDate: string,
    walletNumber: string,
  }[],
};

export type UpdateCashBackDonationPreferencesReqType = {
  cashbackDonation: boolean,
};

export type UpdateCashBackDonationPreferencesResType = {};

export type GetCharityListReqType = {
  limit: number,
  offset: number,
};

export type GetCharityListResType = {
  charitiesList: {
    charityIconUrl: string,
    charityId: string,
    charityImageUrl: string,
    charityNameAr: string,
    charityNameEn: string,
    donationTypesList: {
      descriptionAr: string,
      descriptionEn: string,
      donationIconUrl: string,
      donationId: string,
      donationImageUrl: string,
      donationType: string,
      isActive: boolean,
      maxDonation: number,
      minDonation: number,
      suggestedDonation: string,
      transactionRequestType: string,
    }[],
    isActive: true,
    walletNumber: string,
  }[],
  count: number,
};
