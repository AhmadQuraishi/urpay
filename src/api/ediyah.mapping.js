// @flow
import _ from 'lodash';
import {RootReducer} from '../../App';
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
  AssignRandomEdiyahToMemberReqType,
  AssignRandomEdiyahToMemberResType,
  CreateEdiyahFixedAmountGroupReqType,
  CreateEdiyahFixedAmountGroupResType,
  CreateEdiyahRandomAmountGroupReqType,
  CreateEdiyahRandomAmountGroupResType,
  GenerateClaimedPromoCodeReqType,
  GenerateClaimedPromoCodeResType,
  GetEdiyahGroupsReqType,
  GetEdiyahGroupsResType,
  GetGroupEdiyahsReqType,
  GetGroupEdiyahsResType,
  GetPartyIdsListByMobilesReqType,
  GetPartyIdsListByMobilesResType,
  GetSeasonDetailsReqType,
  GetSeasonDetailsResType,
  UpdateEdiyahIsClaimableStatusReqType,
  UpdateEdiyahIsClaimableStatusResType,
  ValidateGroupRulesAndWalletBalancesReqType,
  ValidateGroupRulesAndWalletBalancesResType,
  claimARBoxReqType,
  claimARBoxResType,
  getArCampaignEligibilityReqType,
  getArCampaignEligibilityResType,
  getCampaignRegionsReqType,
  getCampaignRegionsResType,
  getClaimedArGiftDetailsResType,
} from './ediyah.types';

import i18n from 'i18next';
import moment from 'moment';
import type {ReducerTypes} from 'urpay/redux/types';
import {getActiveCampaignRes, getActiveCampaignResType} from './ediyah.types';

class EdiyahMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  createEdiyahFixedAmountGroupReq(req: CreateEdiyahFixedAmountGroupReqType): * {
    return {
      groupCreatorWalletId: req.groupCreatorWalletId,
      groupMessage: req.groupMessage,
      groupName: req.groupName,
      groupTotalAmount: {
        amount: req.groupTotalAmount,
        currency: 'SAR',
      },
      members: req.members,
      seasonId: req.seasonId,
    };
  }
  createEdiyahFixedAmountGroupRes(
    res: any
  ): {body: CreateEdiyahFixedAmountGroupResType | null} & APIResponseType {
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

    return {
      withError: false,
      body: {
        group: {
          bulkTransactionId: body.group.bulkTransactionId,
          groupCreatorPartyId: body.group.groupCreatorPartyId,
          groupCreatorWalletId: body.group.groupCreatorWalletId,
          groupId: body.group.groupId,
          groupMessage: body.group.groupMessage,
          groupName: body.group.groupName,
          groupStatus: body.group.groupStatus,
          groupType: body.group.groupType, // 'FIXED_AMOUNT' | 'RANDOM',
          remainingEdiyahsCount: body.group.remainingEdiyahsCount,
          seasonId: body.group.seasonId,
          totalEdiyahsCount: body.group.totalEdiyahsCount,
          totalEdyiahsAmount: {
            amount: body.group.totalEdyiahsAmount.amount,
            currency: body.group.totalEdyiahsAmount.currency,
          },
        },
        members: body.members.map((member) => {
          return {
            ediyah: {
              amount: {
                amount: member.ediyah?.amount?.amount,
                currency: member.ediyah?.amount?.currency,
              },
              bulktransactionId: member.ediyah?.bulktransactionId,
              ediyahMessage: member.ediyah?.ediyahMessage,
              edyiahId: member.ediyah?.edyiahId,
              gameStatus: member.ediyah?.gameStatus,
              groupMessage: member.ediyah?.groupMessage,
              status: member.ediyah?.status,
              transactionId: member.ediyah?.transactionId,
            },
            isUrpayWinner: member.isUrpayWinner,
            memberCategory: member.memberCategory, // NON_WALLET | WALLET
            memberId: member.memberId,
            memberName: member.memberName,
            memberStatus: member.memberStatus,
            memberType: member.memberType, // OWNER | USER
            mobileNumber: member.mobileNumber,
            nickName: member.nickName,
            partyId: member.partyId,
            urPayGift: {
              amount: {
                amount: member.urPayGift?.amount,
                currency: member.urPayGift?.currency,
              },
              id: member.urPayGift?.partyId,
              text: member.urPayGift?.partyId,
              type: member.urPayGift?.partyId,
            },
            walletId: member.walletId,
          };
        }),
      },
    };
  }

  createEdiyahRandomAmountGroupReq(
    req: CreateEdiyahRandomAmountGroupReqType
  ): * {
    return {
      bulkTransactionId: req.bulkTransactionId,
      ediyahs: req.ediyahs,
      groupCreatorWalletId: req.groupCreatorWalletId,
      groupMessage: req.groupMessage,
      groupName: req.groupName,
      groupTotalAmount: {
        amount: req.groupTotalAmount,
        currency: 'SAR',
      },
      members: req.members,
      seasonId: req.seasonId,
      randomGameType: req.randomGameType,
    };
  }

  createEdiyahRandomAmountGroupRes(
    res: any
  ): {body: CreateEdiyahRandomAmountGroupResType | null} & APIResponseType {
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

    return {
      withError: false,
      body: {
        group: {
          bulkTransactionId: body.group.bulkTransactionId,
          groupCreatorPartyId: body.group.groupCreatorPartyId,
          groupCreatorWalletId: body.group.groupCreatorWalletId,
          groupId: body.group.groupId,
          groupMessage: body.group.groupMessage,
          groupName: body.group.groupName,
          groupStatus: body.group.groupStatus,
          groupType: body.group.groupType, // 'FIXED_AMOUNT' | 'RANDOM',
          remainingEdiyahsCount: body.group.remainingEdiyahsCount,
          seasonId: body.group.seasonId,
          totalEdiyahsCount: body.group.totalEdiyahsCount,
          totalEdyiahsAmount: {
            amount: body.group.totalEdyiahsAmount.amount,
            currency: body.group.totalEdyiahsAmount.currency,
          },
        },
        members: body.members.map((member) => {
          return {
            ediyah: {
              amount: {
                amount: member.ediyah?.amount.amount,
                currency: member.ediyah?.amount.currency,
              },
              bulktransactionId: member.ediyah?.bulktransactionId,
              ediyahMessage: member.ediyah?.ediyahMessage,
              edyiahId: member.ediyah?.edyiahId,
              gameStatus: member.ediyah?.gameStatus,
              groupMessage: member.ediyah?.groupMessage,
              status: member.ediyah?.status,
              transactionId: member.ediyah?.transactionId,
            },
            isUrpayWinner: member.isUrpayWinner,
            memberCategory: member.memberCategory, // NON_WALLET | WALLET
            memberId: member.memberId,
            memberName: member.memberName,
            memberStatus: member.memberStatus,
            memberType: member.memberType, // OWNER | USER
            mobileNumber: member.mobileNumber,
            nickName: member.nickName,
            partyId: member.partyId,
            urPayGift: {
              amount: {
                amount: member.urPayGift?.amount,
                currency: member.urPayGift?.currency,
              },
              id: member.urPayGift?.partyId,
              text: member.urPayGift?.partyId,
              type: member.urPayGift?.partyId,
            },
            walletId: member.walletId,
          };
        }),
      },
    };
  }

  assignRandomEdiyahToMemberReq(req: AssignRandomEdiyahToMemberReqType): * {
    return {
      groupId: req.groupId,
    };
  }
  assignRandomEdiyahToMemberRes(
    res: any
  ): {body: AssignRandomEdiyahToMemberResType | null} & APIResponseType {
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

    return {
      withError: false,
      body: {
        edyiahId: body.edyiahId,
        amount: {
          amount: body.amount.amount,
          currency: body.amount.currency,
        },
      },
    };
  }

  validateGroupRulesAndWalletBalancesReq(
    req: ValidateGroupRulesAndWalletBalancesReqType
  ): * {
    return {
      ediyahAmountList: req.ediyahAmountList,
      groupType: req.groupType === 'random' ? 'RANDOM' : 'FIXED',
      sourceWalletNumber: req.sourceWalletNumber,
      transactionRequestType: 'COUT_EDIYA',
    };
  }
  validateGroupRulesAndWalletBalancesRes(res: any): {
    body: ValidateGroupRulesAndWalletBalancesResType | null,
  } & APIResponseType {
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

    return {
      withError: false,
      body: {
        correctEdiyahAmountLimit: body.correctEdiyahAmountLimit,
        correctTotalMembersNumber: body.correctTotalMembersNumber,
      },
    };
  }

  getEdiyahGroupsReq(req: GetEdiyahGroupsReqType) {
    return {
      isDetailed: true, //req.isDetailed,
      memberType: req.memberType,
    };
  }

  getEdiyahGroupsRes(
    res: any
  ): {body: GetEdiyahGroupsResType | null} & APIResponseType {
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
    const {UserDetails}: ReducerTypes = RootReducer.getState();

    let mappingResult = body.ediyahGroupsList.map((groupItem) => {
      return {
        type:
          groupItem?.group?.groupCreatorPartyId === UserDetails?.consumerId
            ? 'sender'
            : 'receiver',
        bulkTransactionId: groupItem.group.bulkTransactionId,
        groupCreatorPartyId: groupItem.group.groupCreatorPartyId,
        groupCreatorWalletId: groupItem.group.groupCreatorWalletId,
        groupId: groupItem.group.groupId,
        groupCreateDateTime: groupItem.group.groupCreateDateTime,
        groupName: groupItem.group.groupName,
        groupStatus: groupItem.group.groupStatus,
        randomGameType: groupItem.group.randomGameType,
        status: groupItem.group.groupStatus.toLowerCase(),
        groupType: groupItem.group.groupType, // 'FIXED_AMOUNT' | 'RANDOM',
        remainingEdiyahsCount: groupItem.group.remainingEdiyahsCount,
        seasonId: groupItem.group.seasonId,
        totalEdiyahsCount: groupItem.group.totalEdiyahsCount,
        totalEdyiahsAmount: {
          amount: groupItem.group.totalEdyiahsAmount.amount,
          currency: groupItem.group.totalEdyiahsAmount.currency,
        },
        totalGroupedEdyiahsAmount: groupItem.group.totalGroupedEdyiahsAmount,
        groupCreatorName: _.find(groupItem.members, {
          memberType: 'CREATOR',
        })?.memberName,
        // this should only be used in case type is receiver
        eidyiahDetails: _.filter(groupItem.members, (member) => {
          return member.partyId === UserDetails?.consumerId;
        })[0],
      };
    });
    mappingResult = _.groupBy(mappingResult, (x) => x.type);
    return {
      withError: false,
      body: {
        ediyahGroupsList: mappingResult,
      },
    };
  }

  getGroupEdiyahsReq(req: GetGroupEdiyahsReqType) {
    return {
      //seasonId: req.seasonId,
    };
  }

  getGroupEdiyahsRes(
    res: any
  ): {body: GetGroupEdiyahsResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    const {UserDetails}: ReducerTypes = RootReducer.getState();

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    let members = _.filter(body.members, (member) => {
      return member.partyId !== body.group.groupCreatorPartyId;
    });
    return {
      withError: false,
      body: {
        group: {
          bulkTransactionId: body.group.bulkTransactionId,
          groupCreatorPartyId: body.group.groupCreatorPartyId,
          groupCreatorWalletId: body.group.groupCreatorWalletId,
          groupCreateDateTime: body.group.groupCreateDateTime,
          groupId: body.group.groupId,
          groupName: body.group.groupName,
          groupStatus: body.group.groupStatus,
          status: body.group.groupStatus.toLowerCase(),
          groupMessage: body.group.groupMessage,
          randomGameType: body.group.randomGameType,
          groupType: body.group.groupType, // 'FIXED' | 'RANDOM',
          remainingEdiyahsCount: body.group.remainingEdiyahsCount,
          seasonId: body.group.seasonId,
          totalEdiyahsCount: body.group.totalEdiyahsCount,
          totalEdyiahsAmount: {
            amount: body.group.totalEdyiahsAmount.amount,
            currency: body.group.totalEdyiahsAmount.currency,
          },
          totalGroupedEdyiahsAmount: body.group.totalGroupedEdyiahsAmount,
          groupCreatorName: _.find(body.members, {
            memberType: 'CREATOR',
          })?.memberName,
        },
        members: members.map((member) => {
          if (member.memberType === 'RECEIVER') {
            if (
              body.group?.groupType === 'RANDOM' &&
              member?.ediyah?.status === 'ALLOCATED'
            ) {
              let newMember = {
                ...member,
                ediyah: {...member.ediyah, status: 'UNALLOCATED'},
              };
              return newMember;
            } else {
              return member;
            }
          }
        }),
        myEidyiah: _.filter(body.members, (member) => {
          return member.partyId === UserDetails?.consumerId;
        })[0],
      },
    };
  }

  getSeasonDetailsReq(req: GetSeasonDetailsReqType) {
    return {
      isActive: req.isActive,
    };
  }

  getSeasonDetailsRes(
    res: any
  ): {body: GetSeasonDetailsResType | null} & APIResponseType {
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

    return {
      withError: false,
      body: {
        seasons: body.seasons.map((season) => {
          return {
            canCreateEdiyah: season.canCreateEdiyah,
            canReceiveEdiyah: season.canReceiveEdiyah,
            canViewSent: season.canViewSent,
            endDateTime: season.endDateTime,
            isEnabled: season.isEnabled,
            seasonId: season.seasonId,
            seasonName: season.seasonName,
            startDateTime: season.startDateTime,
          };
        }),
      },
    };
  }

  getPartyIdsListByMobilesReq(req: GetPartyIdsListByMobilesReqType) {
    return {
      mobileList: req.mobileList,
      enablePrivacyRules: req.enablePrivacyRules,
    };
  }

  getPartyIdsListByMobilesRes(
    res: any
  ): {body: GetPartyIdsListByMobilesResType | null} & APIResponseType {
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

    return {
      withError: false,
      body: {
        consumers: body.consumers.map((consumer) => {
          return {
            mobile: consumer.mobile,
            nameAr: consumer.nameAr,
            nameEn: consumer.nameEn,
            partyId: consumer.partyId,
            profilePicture: consumer.profilePicture,
            showName: consumer.showName, // 'N' 'Y',
            walletId: consumer.walletId,
          };
        }),
      },
    };
  }

  updateEdiyahIsClaimableStatusReq(req: UpdateEdiyahIsClaimableStatusReqType) {
    return {
      ediyahId: req.ediyahId,
      isClaimable: req.isClaimable,
    };
  }

  updateEdiyahIsClaimableStatusRes(
    res: any
  ): {body: UpdateEdiyahIsClaimableStatusResType | null} & APIResponseType {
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

    return {
      withError: false,
      body: {
        ediyahId: body.ediyahId,
        isClaimable: body.isClaimable,
      },
    };
  }

  //AR Eidiyah =========================================================

  getCampaignRegionsReq(req: getCampaignRegionsReqType) {
    return {
      campaignId: req.campaignId,
      cityCode: req.cityCode,
      limit: 30,
      offset: 0,
      regionCode: req.regionCode,
      latitude: req.latitude,
      longitude: req.longitude,
    };
  }

  getRegions = (region) => {
    switch (region) {
      case 'RF':
        return i18n.t('Eidiya.Region1');
      case 'BT':
        return i18n.t('Eidiya.Region2');
      case 'WP':
        return i18n.t('Eidiya.Region3');
      case 'BRC':
        return i18n.t('Eidiya.Region4');
      case 'UW':
        return i18n.t('Eidiya.Region5');
      case 'JC':
        return i18n.t('Eidiya.Region6');
      case 'RM':
        return i18n.t('Eidiya.Region7');
      case 'PMP':
        return i18n.t('Eidiya.Region8');
      case 'AW':
        return i18n.t('Eidiya.Region9');
      case 'KCW':
        return i18n.t('Eidiya.Region10');
      case 'AS':
        return i18n.t('Eidiya.Region11');
      case 'KB':
        return i18n.t('Eidiya.Region12');
      case 'PSP':
        return i18n.t('Eidiya.Region13');
      case 'MGP':
        return i18n.t('Eidiya.Region14');
      case 'SP':
        return i18n.t('Eidiya.Region15');
      case 'ANW':
        return i18n.t('Eidiya.Region16');
      case 'UMW':
        return i18n.t('Eidiya.Region17');
      case 'KFP':
        return i18n.t('Eidiya.Region18');
      case 'JQ':
        return i18n.t('Eidiya.Region19');
      case 'BU':
        return i18n.t('Eidiya.Region20');
      case 'KAP':
        return i18n.t('Eidiya.Region21');
      case 'ARP':
        return i18n.t('Eidiya.Region22');
      case 'AFP':
        return i18n.t('Eidiya.Region23');
      default:
        return region;
    }
  };

  getCampaignRegionsRes(
    res: any
  ): {body: getCampaignRegionsResType} & APIResponseType {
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

    let regions = body.regions.map((region) => {
      return {
        label: region.regionCode,
        value: region.regionCode,
        bottomLeftGeolocation: {
          latitude: region.bottomLeftGeolocation.latitude,
          longitude: region.bottomLeftGeolocation.longitude,
        },
        topRightGeolocation: {
          latitude: region.topRightGeolocation.latitude,
          longitude: region.topRightGeolocation.longitude,
        },
      };
    });
    return {
      withError: false,
      body: {
        regions: regions,
        count: body.count,
        campaignEnabled: body.campaignEnabled,
        campaignEndTimestamp: moment(body.campaignEndTimestamp)
          .locale('en')
          .format('DD.MM.YYYY'),
        campaignStartTimestamp: moment(body.campaignStartTimestamp)
          .locale('en')
          .format('DD.MM.YYYY'),
        giftType: body.giftType,
      },
    };
  }

  getClaimedArGiftDetailsRes(
    res: any
  ): {body: getClaimedArGiftDetailsResType} & APIResponseType {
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
    return {
      withError: false,
      body: {
        details: body,
        claimedAtTime: moment(body.claimedAtTimestamp)
          .locale('en')
          .format('hh:mm A'),
        claimedAtDate: moment(body.claimedAtTimestamp)
          .locale('en')
          .format('DD.MM.YYYY'),
        amount: body.giftsAmount,
        giftsStatus: body.giftsStatus,
        location: body.location?.regionCode,
      },
    };
  }

  getARRegionLocationsReq(req: getARRegionLocationsReqType) {
    return {
      campaignId: req.campaignId,
      regionCode: req.regionCode,
      latitude: req.latitude,
      longitude: req.longitude,
      // limit: 30,
      // offset: 0,
    };
  }

  getOpenBox(box) {
    let isOpen;
    let isTimeStampNull = box?.claimableFromTimestamp == null;
    if (box.giftBoxStatus === 'CLAIMED') {
      isOpen = true;
    } else
      isOpen =
        !box?.canBeClaimedNow || moment().isBefore(box?.claimableFromTimestamp);
    return isOpen;
  }

  getARRegionLocationsRes(
    res: any
  ): {body: getARRegionLocationsResType} & APIResponseType {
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

    // let location = _.filter(body.locations, function (o) {
    //   return moment().isAfter(o.claimableFromTimestamp);
    // });
    let locations = body.locations.map((box) => {
      return {
        id: box.boxId,
        canBeClaimedNow: box.canBeClaimedNow,
        claimableFromTimestamp: box.claimableFromTimestamp,
        location: {
          lat: box.location?.geolocation?.latitude,
          lng: box.location?.geolocation?.longitude,
        },
        isOpen: this.getOpenBox(box),
      };
    });
    return {
      withError: false,
      body: {
        locations: locations,
        count: body.count,
      },
    };
  }

  claimARBoxReq(req: claimARBoxReqType) {
    return {
      campaignId: req.campaignId,
      regionCode: req.regionCode,
      latitude: req.latitude,
      longitude: req.longitude,
      boxId: req.boxId,
    };
  }

  claimARBoxRes(res: any): {body: claimARBoxResType} & APIResponseType {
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

    return {
      withError: false,
      body: {
        giftAmount: body.giftAmount,
        giftTransactionRequestId: body.giftTransactionRequestId,
        latitude: body.latitude,
        longitude: body.longitude,
        giftRegionCode: body.giftRegionCode,
        promoCode: body.promoCode,
      },
    };
  }
  GenerateClaimedPromoCodeReq(req: GenerateClaimedPromoCodeReqType) {
    return {
      campaignId: req.campaignId,
      regionCode: req.regionCode,
      boxId: req.boxId,
    };
  }

  GenerateClaimedPromoCodeRes(
    res: any
  ): {body: GenerateClaimedPromoCodeResType} & APIResponseType {
    try {
      const header = res.header;
      const body = res.body;
      const validate = this.validate(header);
      if (validate !== null) {
        return {
          withError: true,
          errorCode: validate,
          body: null,
        };
      }
      return {
        giftPromoCode: body.giftPromoCode,
        giftStatus: body.giftStatus,
      };
    } catch (e) {
      console.error('GenerateClaimedPromoCodeResType ', e);
    }
  }
  getArCampaignEligibilityReq(req: getArCampaignEligibilityReqType) {
    return {
      campaignId: req.campaignId,
    };
  }
  getArCampaignEligibilityRes(
    res: APIResponseStructureType
  ): {body: getArCampaignEligibilityResType} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: {
        eligibleGiftsCount: body.eligibleGiftsCount,
        remainingEligibleGiftsCount: body.remainingEligibleGiftsCount,
        xVerificationToken: httpHeader.xVerificationToken,
      },
    };
  }
  getActiveCampaignRes(
    res: APIResponseStructureType
  ): {body: getActiveCampaignResType} & APIResponseType {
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
    return {
      withError: false,
      body: {
        campaignId: body.campaignId,
        giftType: body.giftType,
      },
    };
  }
}

export default EdiyahMapping;
