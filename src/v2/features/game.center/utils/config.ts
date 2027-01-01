import remoteConfig from 'urpay/utils/remoteConfig';
import AppContext, {
  GAME_CONTAINER,
  GAME_CONTAINER_ONBOARDING,
} from 'urpay/utils/AppContext';
import languageUtil from 'urpay/utils/languageUtil';
import {TermsAndConditions} from 'src/v2/constants/termsAndConditions';
import {Util} from 'urpay/utils/index';
import type {IGameConfig, IAssets, ISounds} from '../api/types';

type EndAPIs = any[];

type AssetTypeValue =
  | 'moreLivesBanner'
  | 'rewardsScreenCover'
  | 'sheepFace'
  | 'scoreScreenMainImage'
  | 'crown';

// ─── proxy helpers ──────────────────────────────────────────────────────────

function createProxyConfig(config: IGameConfig): IGameConfig {
  return new Proxy(config, {
    get(target: any, prop: any) {
      switch (target[prop]) {
        case config.startDate:
          return new Date(config.startDate);
        case config.endDate:
          return new Date(config.endDate);
        default:
          return target[prop];
      }
    },
  });
}

function checkIsGameStarted(config: IGameConfig): boolean {
  return new Date() >= new Date(config.startDate);
}

function checkIsGameActive(config: IGameConfig): boolean {
  const now = new Date();
  return now >= new Date(config.startDate) && now <= new Date(config.endDate);
}

function checkIsNewGame(config: IGameConfig): boolean {
  const oldId = AppContext.get(GAME_CONTAINER, true);
  const isNew = (oldId ?? 0) !== config?.id;
  if (isNew) {
    AppContext.put(GAME_CONTAINER, config?.id, true);
    AppContext.delete(GAME_CONTAINER_ONBOARDING, true);
  }
  return isNew;
}


function extractDates(config: IGameConfig): {start: Date; end: Date} {
  return {
    start: new Date(config.startDate),
    end: new Date(config.endDate),
  };
}

function checkGameEndStatus(config: IGameConfig): boolean {
  return new Date() > new Date(config.endDate);
}

// ─── Singleton Config ────────────────────────────────────────────────────────

class GameCenterConfig {
  private static instance: GameCenterConfig | null = null;
  private proxyConfig: IGameConfig;
  private _gameStarted: boolean;
  private _isGameActive: boolean;
  private _isGameEnded: boolean;
  private sourceConfig: any;
  private _isNewGame: boolean;
  private _dates: {start: Date; end: Date};

  private constructor() {
    const raw = remoteConfig.getGameContainerConfig();
    if (!raw || typeof raw !== 'object') {
      throw new Error('GameCenterConfig: getGameContainerConfig() returned no config');
    }
    this.sourceConfig = raw;
    this.proxyConfig = createProxyConfig(this.sourceConfig);
    this._isGameActive = checkIsGameActive(this.proxyConfig);
    this._gameStarted = checkIsGameStarted(this.proxyConfig);
    this._isNewGame = checkIsNewGame(this.proxyConfig);
    this._dates = extractDates(this.proxyConfig);
    this._isGameEnded = checkGameEndStatus(this.proxyConfig);
  }

  static getInstance(): GameCenterConfig {
    if (!GameCenterConfig.instance) {
      GameCenterConfig.instance = new GameCenterConfig();
    }
    return GameCenterConfig.instance;
  }

  static resetInstance(): void {
    GameCenterConfig.instance = null;
  }

  getConfig(): IGameConfig {
    return this.proxyConfig;
  }

  getGameId(): number {
    return this.sourceConfig.id;
  }

  isGameStarted(): boolean {
    return this._gameStarted;
  }

  getGameStatus(): boolean {
    return this._isGameActive;
  }

  checkGameEnded(): boolean {
    return this._isGameEnded;
  }

  checkIsNewGame(): boolean {
    return this._isNewGame;
  }

  getTermsUrl(): string {
    return TermsAndConditions.GameCenterTermsUrl;
  }

  getDates(): {start: Date; end: Date} {
    return this._dates;
  }

  getAssets(): IAssets {
    return this.proxyConfig.assets;
  }

  getImageUrl(imageName: AssetTypeValue): string {
    const selectedImageUrl = this.proxyConfig.assets[imageName]?.url;
    return languageUtil.translate(selectedImageUrl);
  }

  getSounds(): ISounds {
    return this.proxyConfig.sounds;
  }

  getMoreLives(): any[] {
    return this.proxyConfig.moreLives as any[];
  }

  getGameDates(): {startDate: Date; endDate: Date} {
    const start = this.proxyConfig?.startDate;
    const end = this.proxyConfig?.endDate;
    return {
      startDate: start ? new Date(start) : new Date(),
      endDate: end ? new Date(end) : new Date(),
    };
  }

  checkStatus(): 'notStarted' | 'paused' | 'running' | 'ended' {
    return this.proxyConfig.status;
  }

  getLimitsLeaderBoard(): number {
    return this.proxyConfig.limitLeaderBoardNumber ?? 30;
  }

  getTransactionType(): string {
    return this.proxyConfig.transactionType ?? '';
  }

  getBGURL(): string {
    return this.proxyConfig?.assets?.raysBackground?.url?.en ?? '';
  }

  getShifftedBGURL(): string {
    return this.proxyConfig?.assets?.raysShifftedBackground?.url?.en ?? '';
  }

  getMaxAttempts(): number {
    return this.proxyConfig?.maxUsedAttempts ?? 0;
  }

  getWhiteListedAPIs(): EndAPIs {
    const result: any[] = [];
    this.proxyConfig.moreLives.forEach((life: any) => {
      const isEntitled = Util.Functions.IsItemEntitled(life.pageKey).entitled;
      if (life.endpoints && Array.isArray(life.endpoints) && isEntitled) {
        life.endpoints.forEach((endpoint: any) => {
          result.push({
            url: endpoint?.url,
            key: endpoint?.key,
            pattern: endpoint?.pattern,
          });
        });
      }
    });
    return result;
  }
}

export default GameCenterConfig;
