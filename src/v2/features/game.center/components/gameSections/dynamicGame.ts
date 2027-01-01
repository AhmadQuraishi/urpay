import {GameCardEntry, FirebaseGameConfig} from '../../types';
import {Util} from 'urpay/utils/index';

const createDynamicGame = (firebaseGame: FirebaseGameConfig): GameCardEntry => {
  let hasHowToPlay = false;

  return {
    id: firebaseGame.id,
    order: firebaseGame.order,
    onFetch: () => {
      const gameConfig = Util.RemoteConfig.getGameByConfigKey(firebaseGame.configKey);
      hasHowToPlay = !!gameConfig?.howToPlay;
    },
    getCardItem: () => ({
      id: firebaseGame.id,
      order: firebaseGame.order,
      title: firebaseGame.title,
      description: firebaseGame.description,
      image: firebaseGame.icon,
      configKey: firebaseGame.configKey,
      enabled: firebaseGame.enabled,
      visible: firebaseGame.visible,
      hasHowToPlay,
    }),
  };
};

export default createDynamicGame;
