import {useNavigation} from '@react-navigation/core';
import {GameCardEntry, GameTutorial} from '../../../types';
import {Util} from 'urpay/utils/index';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const cashbackGameHowToPlay: GameTutorial = {
  title: 'CashbackTreas.Tutorial.Header',
  subtitle: 'CashbackTreas.Tutorial.Description1',
  sections: [
    {
      sectionTitle: 'neoCards.HowWork.Header',
      tips: [
        {
          title: 'neoCards.HowWork.Title1',
          description: 'neoCards.HowWork.Description1',
          iconUrl: 'cashback_game_revamp',
        },
        {
          title: 'neoCards.HowWork.Title2',
          description: 'neoCards.HowWork.Description2',
          iconUrl: 'cashback_game_2',
        },
        {
          title: 'neoCards.HowWork.Title3',
          description: 'neoCards.HowWork.Description3',
          iconUrl: 'cashback_game_3',
        },
      ],
    },
    {
      sectionTitle: 'neoCards.HowWork.Header2',
      tips: [
        {
          title: 'neoCards.HowWork.Title4',
          description: 'neoCards.HowWork.Description4',
          iconUrl: 'cashback_game_4',
        },
        {
          title: 'neoCards.HowWork.Title5',
          description: 'neoCards.HowWork.Description5',
          iconUrl: 'cashback_game_5',
        },
        {
          title: 'neoCards.HowWork.Title6',
          description: 'neoCards.HowWork.Description6',
          iconUrl: 'cashback_game_6',
        }
      ],
    },
  ],
};

const createCashbackGame = (): GameCardEntry => {
  let entitled = false;
  let hasHowToPlay = false;

  const navigation = useNavigation<any>();
  const moveToCashbackGame = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.TRANSACTIONS_GAMES_LIST);
  };

  return {
    id: 'cashback_game',
    order: 1,
    onFetch: () => {
      entitled = Util.Functions.IsItemEntitled(
        Util.Constants.ITEM_ENTITLEMENTS.GAME_CONTAINER
      ).entitled;
    },
    getCardItem: () => ({
      id: 'cashback_game',
      order: 1,
      title: 'CashbackTreas.IconicButton',
      description: 'CashbackTreas.Description',
      image: 'cashback_game_revamp',
      enabled: true,
      visible: entitled,
      hasHowToPlay: true,
      howToPlay: cashbackGameHowToPlay,
      onPlay: moveToCashbackGame,
    }),
  };
};

export default createCashbackGame;
