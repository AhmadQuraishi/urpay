// @flow
import type {APIResponseType, WalletTypes} from '../util/types';

export interface EdiyahInterface {
  createEdiyahFixedAmountGroup(
    req: CreateEdiyahFixedAmountGroupReqType
  ): Promise<{body: CreateEdiyahFixedAmountGroupResType} & APIResponseType>;

  createEdiyahRandomAmountGroup(
    req: CreateEdiyahRandomAmountGroupReqType
  ): Promise<{body: CreateEdiyahRandomAmountGroupResType} & APIResponseType>;

  assignRandomEdiyahToMember(
    req: AssignRandomEdiyahToMemberReqType
  ): Promise<{body: AssignRandomEdiyahToMemberResType} & APIResponseType>;

  validateGroupRulesAndWalletBalances(
    req: ValidateGroupRulesAndWalletBalancesReqType
  ): Promise<
    {body: ValidateGroupRulesAndWalletBalancesResType} & APIResponseType,
  >;

  getEdiyahGroups(
    req: GetEdiyahGroupsReqType
  ): Promise<{body: GetEdiyahGroupsResType} & APIResponseType>;

  getGroupEdiyahs(
    req: GetGroupEdiyahsReqType
  ): Promise<{body: GetGroupEdiyahsResType} & APIResponseType>;

  getSeasonDetails(
    req: GetSeasonDetailsReqType
  ): Promise<{body: GetSeasonDetailsResType} & APIResponseType>;

  getPartyIdsListByMobiles(
    req: GetPartyIdsListByMobilesReqType
  ): Promise<{body: GetPartyIdsListByMobilesResType} & APIResponseType>;

  updateEdiyahIsClaimableStatus(
    req: UpdateEdiyahIsClaimableStatusReqType
  ): Promise<{body: UpdateEdiyahIsClaimableStatusResType} & APIResponseType>;

  /// AR_Eidiyah ===============================================================================
  getCampaignRegions(
    req: getCampaignRegionsReqType
  ): Promise<{body: getCampaignRegionsResType} & APIResponseType>;

  getClaimedArGiftDetails(
    req: getClaimedArGiftDetailsReqType
  ): Promise<{body: getClaimedArGiftDetailsResType} & APIResponseType>;

  getARRegionLocations(
    req: getARRegionLocationsReqType
  ): Promise<{body: getARRegionLocationsResType} & APIResponseType>;

  claimARBox(
    req: claimARBoxReqType
  ): Promise<{body: claimARBoxResType} & APIResponseType>;

  generateClaimedPromoCode(
    req: GenerateClaimedPromoCodeReqType
  ): Promise<{body: GenerateClaimedPromoCodeResType} & APIResponseType>;

  getArCampaignEligibility(
    req: getArCampaignEligibilityReqType
  ): Promise<{body: getArCampaignEligibilityResType} & APIResponseType>;
}

export type CreateEdiyahFixedAmountGroupReqType = {
  groupCreatorWalletId: string,
  groupMessage: string,
  groupName: string,
  groupTotalAmount: {amount: number, currency: string},
  members: {
    ediyahAmount: {amount: number, currency: string},
    ediyahMessage: string,
    mobileNumber: string,
    name: string,
    nickName?: string,
    partyId?: string,
    userWalletId?: string,
  }[],
  seasonId: string,
  transactionRequestType: string, // 'COUT_EDIYA'
};
export type CreateEdiyahFixedAmountGroupResType = {
  group: {
    bulkTransactionId: string,
    groupCreatorPartyId: string,
    groupCreatorWalletId: string,
    groupId: string,
    groupMessage: string,
    groupName: string,
    groupStatus: string,
    groupType: string, // 'FIXED_AMOUNT' | 'RANDOM',
    remainingEdiyahsCount: number,
    seasonId: string,
    totalEdiyahsCount: number,
    totalEdyiahsAmount: {amount: number, currency: string},
  },
  members: {
    ediyah: {
      amount: {amount: number, currency: string},
      bulktransactionId: string,
      ediyahMessage: string,
      edyiahId: string,
      gameStatus: string,
      groupMessage: string,
      status: string, // ALLOCATED | EXPIRED | REFUNDED | TRANSFERRED | UNALLOCATED
      transactionId: string,
    },
    isUrpayWinner: boolean,
    memberCategory: string, // NON_WALLET | WALLET
    memberId: string,
    memberName: string,
    memberStatus: string,
    memberType: string, // OWNER | USER
    mobileNumber: string,
    nickName: string,
    partyId: string,
    urPayGift: {
      amount: {amount: number, currency: string},
      id: string,
      text: string,
      type: string,
    },
    walletId: string,
  }[],
};

export type CreateEdiyahRandomAmountGroupReqType = {
  bulkTransactionId?: string,
  ediyahs: {ediyahAmount: {amount: number, currency: string}}[],
  groupCreatorWalletId: string,
  groupMessage: string,
  groupName: string,
  groupTotalAmount: {amount: number, currency: string},
  members: {
    ediyahAmount?: {amount: number, currency: string},
    ediyahMessage: string,
    mobileNumber: string,
    name: string,
    nickName?: string,
    partyId?: string,
    userWalletId?: string,
  }[],
  seasonId: string,
  transactionRequestType: string, // 'COUT_EDIYA'
  randomGameType: 'DEFAULT' | 'EID_ADHA',
};
export type CreateEdiyahRandomAmountGroupResType = {
  group: {
    bulkTransactionId: string,
    groupCreatorPartyId: string,
    groupCreatorWalletId: string,
    groupId: string,
    groupMessage: string,
    groupName: string,
    groupStatus: string,
    groupType: string, // 'FIXED_AMOUNT' | 'RANDOM',
    remainingEdiyahsCount: number,
    seasonId: string,
    totalEdiyahsCount: number,
    totalEdyiahsAmount: {amount: number, currency: string},
  },
  members: {
    ediyah: {
      amount: {amount: number, currency: string},
      bulktransactionId: string,
      ediyahMessage: string,
      edyiahId: string,
      gameStatus: string,
      groupMessage: string,
      status: string, // ALLOCATED | EXPIRED | REFUNDED | TRANSFERRED | UNALLOCATED
      transactionId: string,
    },
    isUrpayWinner: boolean,
    memberCategory: string, // NON_WALLET | WALLET
    memberId: string,
    memberName: string,
    memberStatus: string,
    memberType: string, // OWNER | USER
    mobileNumber: string,
    nickName: string,
    partyId: string,
    urPayGift: {
      amount: {amount: number, currency: string},
      id: string,
      text: string,
      type: string,
    },
    walletId: string,
  }[],
};

export type AssignRandomEdiyahToMemberReqType = {
  groupId: string,
};
export type AssignRandomEdiyahToMemberResType = {
  edyiahId: string,
  amount: {amount: string, currency: string},
};

export type ValidateGroupRulesAndWalletBalancesReqType = {
  ediyahAmountList: {amount: string, currency: string}[],
  groupType: string, // FIXED | RANDOM
  sourceWalletNumber: string,
  transactionRequestType: string, // 'COUT_EDIYA'
};
export type ValidateGroupRulesAndWalletBalancesResType = {
  correctEdiyahAmountLimit: boolean,
  correctTotalMembersNumber: boolean,
};

export type GetEdiyahGroupsReqType = {
  seasonId: string,
  isDetailed: boolean,
  memberType: 'CREATOR' | 'RECEIVER',
};
export type GetEdiyahGroupsResType = {
  ediyahGroupsList: {
    group: {
      bulkTransactionId: string,
      groupCreatorPartyId: string,
      groupCreatorWalletId: string,
      groupId: string,
      groupName: string,
      groupStatus: string,
      groupType: string, // 'FIXED_AMOUNT' | 'RANDOM',
      remainingEdiyahsCount: number,
      seasonId: string,
      totalEdiyahsCount: number,
      totalEdyiahsAmount: {amount: number, currency: string},
    },
    members: {
      ediyah: {
        amount: {amount: number, currency: string},
        edyiahId: string,
        status: string, // ALLOCATED | EXPIRED | REFUNDED | TRANSFERRED | UNALLOCATED
        transactionId: string,
      },
      gameStatus: string,
      isUrpayWinner: boolean,
      memberCategory: string, // NON_WALLET | WALLET
      memberId: string,
      memberName: string,
      memberStatus: string,
      memberType: string, // OWNER | USER
      mobileNumber: string,
      nickName: string,
      partyId: string,
      urPayGift: {
        amount: {amount: number, currency: string},
        id: string,
        text: string,
        type: string,
      },
      walletId: string,
    }[],
  }[],
};

export type GetGroupEdiyahsReqType = {
  groupId: string,
};
// Get Group Details
export type GetGroupEdiyahsResType = {
  group: {
    bulkTransactionId: string,
    groupCreatorPartyId: string,
    groupCreatorWalletId: string,
    groupId: string,
    groupName: string,
    groupStatus: string,
    groupType: string, // 'FIXED_AMOUNT' | 'RANDOM',
    remainingEdiyahsCount: number,
    seasonId: string,
    totalEdiyahsCount: number,
    totalEdyiahsAmount: {amount: number, currency: string},
  },
  members: {
    ediyah: {
      amount: {amount: number, currency: string},
      edyiahId: string,
      status: string, // ALLOCATED | EXPIRED | REFUNDED | TRANSFERRED | UNALLOCATED
      transactionId: string,
      isClaimable: boolean,
    },
    gameStatus: string,
    isUrpayWinner: boolean,
    memberCategory: string, // NON_WALLET | WALLET
    memberId: string,
    memberName: string,
    memberStatus: string,
    memberType: string, // OWNER | USER
    mobileNumber: string,
    nickName: string,
    partyId: string,
    urPayGift: {
      amount: {amount: number, currency: string},
      id: string,
      text: string,
      type: string,
    },
    walletId: string,
  }[],
};

export type GetSeasonDetailsReqType = {
  isActive: boolean,
};
export type GetSeasonDetailsResType = {
  seasons: {
    canCreateEdiyah: boolean,
    canReceiveEdiyah: boolean,
    canViewSent: boolean,
    endDateTime: string,
    isEnabled: boolean,
    seasonId: string,
    seasonName: string,
    startDateTime: string,
  }[],
};

export type GetPartyIdsListByMobilesReqType = {
  mobileList: string,
  enablePrivacyRules: boolean,
};
export type GetPartyIdsListByMobilesResType = {
  consumers: {
    mobile: string,
    nameAr: string,
    nameEn: string,
    partyId: string,
    profilePicture: string,
    showName: string, // 'N' 'Y',
    walletId: string,
  }[],
};
export type UpdateEdiyahIsClaimableStatusReqType = {
  ediyahId: string,
  isClaimable: boolean,
};
export type UpdateEdiyahIsClaimableStatusResType = {
  ediyahId: string,
  isClaimable: boolean,
};

export type getCampaignRegionsReqType = {
  campaignId: string,
  cityCode?: string,
  limit?: number,
  offset?: number,
  regionCode?: boolean,
  longitude: number,
  latitude: number,
};

export type getCampaignRegionsResType = {
  count: number,
  regions: [
    {
      bottomLeftGeolocation: {
        latitude: number,
        longitude: number,
      },
      cityCode: string,
      regionCode: string,
      topRightGeolocation: {
        latitude: number,
        longitude: number,
      },
    },
  ],
  campaignEnabled: boolean,
  campaignEndTimestamp: string,
  campaignStartTimestamp: string,
  giftType: 'AMOUNT' | 'PROMO_CODE',
};

export type getClaimedArGiftDetailsReqType = {
  campaignId: string,
  limit: number,
  offset: number,
};
export type GiftType = {
  boxId: string,
  giftStatus: 'CLAIMED' | 'CLAIM_FAILED' | 'CLAIM_INITIATED' | 'NOT_CLAIMED',
  giftType: 'AMOUNT',
  claimedAtTimestamp: string,
  giftTransactionRequestId: string,
  giftTransactionStatusCode: string,
  giftTransactionStatusDescription: string,
  location: {
    assignedGiftsCount: number,
    cityCode: string,
    enabledFlag: boolean,
    geolocation: {
      latitude: number,
      longitude: number,
    },
    locationCode: string,
    regionCode: string,
  },
  giftAmount: number,
  giftPromoCode: string,
  campaignEnabled: boolean,
  campaignEndTimestamp: string,
  campaignStartTimestamp: string,
};
export type getClaimedArGiftDetailsResType = {
  gifts: GiftType[],
  giftsCount: number,
  giftsAmount: number,
  giftsStatus: 'CLAIMED' | 'CLAIM_FAILED' | 'CLAIM_INITIATED' | 'NOT_CLAIMED',
  eligibleGiftsCount: number,
  remainingEligibleGiftsCount: number,
};
export type getARRegionLocationsReqType = {
  campaignId: string,
  regionCode: string,
  latitude: number,
  longitude: number,
  limit?: number,
  offset?: number,
};

export type getARRegionLocationsResType = {
  count: number,
  locations: [
    {
      boxId: string,
      canBeClaimedNow: boolean,
      claimableFromTimestamp: string,
      giftBoxStatus:
        | 'CLAIMED'
        | 'CLAIM_FAILED'
        | 'CLAIM_INITIATED'
        | 'NOT_CLAIMED',
      location: {
        assignedGiftsCount: number,
        cityCode: string,
        enabledFlag: boolean,
        geolocation: {
          latitude: number,
          longitude: number,
        },
        locationCode: string,
        regionCode: string,
      },
      otherOpenedGiftsExist: boolean,
    },
  ],
};

export type claimARBoxReqType = {
  campaignId: string,
  regionCode: string,
  latitude: number,
  longitude: number,
  boxId: string,
};

export type claimARBoxResType = {
  giftAmount: number,
  giftTransactionRequestId: string,
  latitude: number,
  longitude: number,
  giftRegionCode: string,
  promoCode: string,
};

export type GenerateClaimedPromoCodeReqType = {
  boxId: string,
  campaignId: string,
  regionCode: string,
};

export type GenerateClaimedPromoCodeResType = {
  giftPromoCode: string,
  giftStatus: string,
};

export type getArCampaignEligibilityReqType = {
  campaignId: string,
};
export type getArCampaignEligibilityResType = {
  eligibleGiftsCount: number,
  remainingEligibleGiftsCount: number,
};
export type getActiveCampaignResType = {
  campaignId: string,
  giftType: string,
};
