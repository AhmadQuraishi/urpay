import remoteConfig from 'urpay/utils/remoteConfig';
import {
  createProxyConfig,
  getDates,
  getGameEndStatus,
  getTermsUrl,
  isGameActive,
  isGameStarted,
  isNewGame,
} from './proxyConfig';
import {
  IGameConfig,
  IAssets,
  type EndAPIs,
  type ISounds,
} from '../interface/gameConfig.interface';
import languageUtil from 'urpay/utils/languageUtil';
import api from 'urpay/api';
import {Util} from 'urpay/utils/index';

const AssetType = {
  MORE_LIVES_BANNER: 'moreLivesBanner',
  REWARDS_SCREEN_COVER: 'rewardsScreenCover',
  SHEEP_FACE: 'sheepFace',
  SCORE_SCREEN_MAIN_IMAGE: 'scoreScreenMainImage',
  CROWN: 'crown',
} as const;

type AssetTypeKey = keyof typeof AssetType;
type AssetTypeValue = (typeof AssetType)[AssetTypeKey];

class Config {
  private static instance: Config | null = null;
  private proxyConfig: IGameConfig;
  private gameStarted: boolean;
  private isGameActive: boolean;
  private isGameEnded: boolean;
  private sourceConfig;
  private isNewGame: boolean;
  private termsUrl: string;
  private dates: {start: Date; end: Date};

  private constructor() {
    this.sourceConfig = remoteConfig.getGameContainerConfig();
    this.proxyConfig = createProxyConfig(this.sourceConfig);
    this.isGameActive = isGameActive(this.proxyConfig);
    this.gameStarted = isGameStarted(this.proxyConfig);
    this.isNewGame = isNewGame(this.proxyConfig);
    this.termsUrl = getTermsUrl(this.proxyConfig);
    this.dates = getDates(this.proxyConfig);
    this.isGameEnded = getGameEndStatus(this.proxyConfig);
  }

  public static getInstance(): Config {
    if (!Config.instance) {
      Config.instance = new Config();
    }
    return Config.instance;
  }

  static resetInstance(): void {
    this.instance = null;
  }

  public getConfig(): IGameConfig {
    return this.proxyConfig;
  }

  public getGameId(): number {
    return this.sourceConfig.id;
  }

  public isGameStarted(): boolean {
    return this.gameStarted;
  }

  public getGameStatus(): boolean {
    return this.isGameActive;
  }

  public checkGameEnded(): boolean {
    return this.isGameEnded;
  }

  public setGameStatus(hasStarted: boolean) {
    this.isGameActive = hasStarted;
  }

  public checkIsNewGame(): boolean {
    return this.isNewGame;
  }

  public getTermsUrl(): string {
    return this.termsUrl;
  }

  public getDates(): {start: Date; end: Date} {
    return this.dates;
  }

  public getAssets(): IAssets {
    return this.proxyConfig.assets;
  }

  public getImageUrl(imageName: AssetTypeValue) {
    const selectedImageUrl = this.proxyConfig.assets[imageName].url;

    return languageUtil.translate(selectedImageUrl);
  }

  public getWhiteListedAPIs(): EndAPIs {
    const result = [];

    this.proxyConfig.moreLives.forEach((life) => {
      const isItemEntitled = Util.Functions.IsItemEntitled(
        life.pageKey
      ).entitled;
      if (life.endpoints && Array.isArray(life.endpoints) && isItemEntitled) {
        life.endpoints.forEach((endpoint) => {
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
  public getSounds(): ISounds {
    return this.proxyConfig.sounds;
  }
  public getMoreLives(): EndAPIs {
    return this.proxyConfig.moreLives;
  }
  public getGameDates(): object {
    return {
      startDate: new Date(this.proxyConfig.startDate),
      endDate: new Date(this.proxyConfig.endDate),
    };
  }

  public checkStatus(): 'notStarted' | 'paused' | 'running' | 'ended' {
    return this.proxyConfig.status;
  }

  public getLimitsLeaderBoard(): any {
    return this.proxyConfig.limitLeaderBoardNumber;
  }
  public getTransactionType(): any {
    return this.proxyConfig.transactionType;
  }

  public getBGURL(): string {
    return this.proxyConfig?.assets?.raysBackground?.url?.en;
  }
  public getShifftedBGURL(): string {
    return this.proxyConfig?.assets?.raysShifftedBackground?.url?.en;
  }
  public getMaxAttemps(): number {
    return this.proxyConfig?.maxUsedAttempts;
  }
  public isMoreLivesEnabled(): boolean {
    return this.proxyConfig?.moreLivesEnabled;
  }
}

export default Config;
