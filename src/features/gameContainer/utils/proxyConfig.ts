import AppContext, {
  GAME_CONTAINER,
  GAME_CONTAINER_ONBOARDING,
} from 'urpay/utils/AppContext';
import {IGameConfig} from '../interface/gameConfig.interface';
import languageUtil from 'urpay/utils/languageUtil';

export function createProxyConfig(config: IGameConfig) {
  return new Proxy(config, {
    get(target, prop) {
      switch (target[prop]) {
        case config.startDate:
          const startDate = new Date(config.startDate);
          return startDate;
        case config.endDate:
          const endDate = new Date(config.endDate);
          return endDate;

        default:
          return target[prop];
      }
    },
  });
}

export function isGameStarted(config: IGameConfig): boolean {
  const now = new Date();
  const startDate = new Date(config.startDate);

  return now >= startDate;
}

export function isGameActive(config: IGameConfig): boolean {
  const now = new Date();

  const startDate = new Date(config.startDate);
  const isStarted = now >= startDate;
  const endDate = new Date(config.endDate);
  const isEneded = now > endDate;
  return isStarted && !isEneded;
}

export function isNewGame(config: IGameConfig): boolean {
  const oldId = AppContext.get(GAME_CONTAINER, true);

  const isNewGame = (oldId ?? 0) != config?.id;
  if (isNewGame) {
    AppContext.put(GAME_CONTAINER, config?.id, true);
    AppContext.delete(GAME_CONTAINER_ONBOARDING, true);
  }
  return isNewGame;
}

export function getTermsUrl(config: IGameConfig): string {
  const termsAndConditionsUrl = config.howToPlay.termsAndConditionsUrl;
  return languageUtil.translate(termsAndConditionsUrl);
}

export function getDates(config: IGameConfig): {start: Date; end: Date} {
  const startDate = new Date(config.startDate);
  const endDate = new Date(config.endDate);

  return {start: startDate, end: endDate};
}

export function getGameEndStatus(config: IGameConfig): boolean {
  const now = new Date();
  const endDate = new Date(config.endDate);
  return now > endDate;
}
