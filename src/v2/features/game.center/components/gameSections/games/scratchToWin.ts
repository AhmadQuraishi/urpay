import API from 'urpay/api';
import {GameCardEntry, GameTutorial} from '../../../types';
import {useNavigation} from '@react-navigation/core';
import {ModalRoutes} from 'src/v2/routes/RoutesList';
import {Util} from 'src/util';

const scratchToWinHowToPlay: GameTutorial = {
  title: 'Scratch&Win.Tutorial.Header',
  subtitle: 'Scratch&Win.Tutorial.Description1',
  sections: [
    {
      sectionTitle: 'AdhaEid.Dash.Section1',
      tips: [
        {
          title: 'Eidiya.Tuto.Label7',
          description: 'neoCards.HowWork.Description2',
          iconUrl: 'scratch_game_1',
        },
      ],
    },
    {
      sectionTitle: 'AdhaEid.Dash.Section1',
      tips: [
        {
          title: 'Eidiya.Tuto.Label7',
          description: 'Eidiya.Tuto.Description5',
          iconUrl: 'scratch_game_2',
        },
        {
          title: 'Eidiya.Tuto.Label8',
          description: 'Eidiya.Tuto.Description6',
          iconUrl: 'scratch_game_3',
        },
      ],
    },
  ],
};

type ScratchGameRouteParams = {
  mto?: string;
  gameType: string;
  initialStep: number;
  transactionId?: string;
  transactionAmount?: number;
  campaignId?: string;
  voucherValue?: number;
  voucherName?: string;
  deliveryOption?: string;
  countryCode?: string;
};

const getRewardsList = (body: any): any[] => {
  if (!body) {
    return [];
  }

  if (Array.isArray(body)) {
    return body;
  }

  const listCandidate =
    body.list || body.items || body.data || body.rewards || body.results || body.rows;

  return Array.isArray(listCandidate) ? listCandidate : [];
};

const buildScratchGameParams = (reward: any): ScratchGameRouteParams | null => {
  if (!reward) {
    return null;
  }

  const campaignDetails = reward.campaignDetails || reward;
  const beneficiary = reward.beneficiaryDetails?.beneficiary || reward.beneficiaryDetails || {};

  const transactionId = campaignDetails?.transactionId || reward?.transactionId;
  const campaignId = campaignDetails?.campaignId || reward?.campaignId;

  if (!transactionId || !campaignId) {
    return null;
  }

  return {
    mto: reward?.mto || reward?.transferOption || reward?.selectedMTO,
    gameType:
      campaignDetails?.gameType || Util.Constants.TRANSFER_GAME_TYPE.SCRATCH_GAME,
    initialStep: 1,
    transactionId,
    transactionAmount: Number(
      reward?.transactionAmount ||
        reward?.amount?.originalLocalValue ||
        campaignDetails?.transactionAmount ||
        0
    ),
    campaignId,
    voucherValue: Number(campaignDetails?.voucherValue || 0),
    voucherName: campaignDetails?.voucherName || '',
    deliveryOption: beneficiary?.deliveryOption || reward?.deliveryOption,
    countryCode: beneficiary?.countryCode || reward?.countryCode,
  };
};

const createScratchToWin = (): GameCardEntry => {
  let enabled = false;
  let scratchGameParams: ScratchGameRouteParams | null = null;
  const navigation = useNavigation<any>();
  const moveToScratchToWinGame = () => {
    navigation.navigate(
      ModalRoutes.REMITTANCE.INTERNATIONAL_TRANSFER_GAME,
      scratchGameParams || {
        gameType: Util.Constants.TRANSFER_GAME_TYPE.SCRATCH_GAME,
        initialStep: 1,
      }
    );
  };

  return {
    id: 'scratch_to_win',
    order: 2,
    onFetch: async () => {
      const responseRewards = await API.API_Calls.Games.getRewardList(true);
      console.log("🚀 ~ createScratchToWin ~ responseRewards:", responseRewards)
      if (responseRewards.body?.count > 0) {
        enabled = true;
        const rewards = getRewardsList(responseRewards.body);
        scratchGameParams = buildScratchGameParams(rewards?.[0]);
      }
    },
    getCardItem: () => ({
      id: 'scratch_to_win',
      order: 2,
      title: 'Scratch&Win.IconicButton',
      description: 'Scratch&Win.Description',
      image: 'scratch_game_revamp',
      enabled: enabled,
      visible: true,
      hasHowToPlay: true,
      howToPlay: scratchToWinHowToPlay,
      onPlay: moveToScratchToWinGame,
    }),
  };
};

export default createScratchToWin;
