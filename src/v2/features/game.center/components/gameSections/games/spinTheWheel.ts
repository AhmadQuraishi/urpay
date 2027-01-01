import {GameCardEntry} from '../../../types';
import {Util} from 'urpay/utils/index';
import API from 'urpay/api';
import { useNavigation } from '@react-navigation/core';


const createSpinTheWheel = (): GameCardEntry => {
  let entitled = false;
  let hasActiveCampaign = false;
  const navigation = useNavigation<any>();
  
   const moveToSpinTheWheelGame = () => {
    navigation.navigate('MGSpinTheWheel');
  };

  return {
    id: 'spin_the_wheel',
    order: 3,
    onFetch: async () => {
      entitled = Util.Functions.IsItemEntitled(
        Util.Constants.ITEM_ENTITLEMENTS.WHEEL_GAME,
      ).entitled;

      if (!entitled) {
        return;
      }

      // Check if there's an active MG rewards campaign
      try {
        const response = await API.API_Calls.MoneyGram.getMoneyGramRewardsDetails({}, true);
        if (!response.withError && response.body?.campaignId) {
          hasActiveCampaign = true;
        }
      } catch {
        // No active campaign
      }
    },
    getCardItem: () => ({
      id: 'spin_the_wheel',
      order: 3,
      title: 'SpinTheWheel.IconicButton',
      description: 'Send via MoneyGram to spin & win',
      image: 'spinTheWheel_game_revamp',
      enabled: hasActiveCampaign,
      visible: entitled,
      hasHowToPlay: false,
      onPlay: moveToSpinTheWheelGame
    }),
  };
};

export default createSpinTheWheel;
