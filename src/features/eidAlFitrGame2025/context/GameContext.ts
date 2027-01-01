import {RootReducer} from '../../../../App';
import moment from 'moment';
import {mmkvStorage} from 'urpay/hooks';
import {Util} from 'urpay/utils';

interface GameType {
  numberOfAttemptsRemaining: number;
  accumulatedScore: number;
  lastWon: boolean;
  nextPlayTime: null | number;
  gifts: string[];
  lastRoundScore: number;
  isFirstTime: boolean;
  maxScore: number;
  playAfterWinningInHours: number;
  prevRouteName: string | null;
  moreLives: any[];
}

const initStateMap: GameType = {
  numberOfAttemptsRemaining: -1,
  accumulatedScore: 0,
  lastRoundScore: 0,
  lastWon: false,
  nextPlayTime: null,
  gifts: [],
  isFirstTime: true,
  maxScore: 0,
  playAfterWinningInHours: 0,
  prevRouteName: null,
  moreLives: [],
};

class GameContext {
  private stateMap: GameType;
  isNavigatedToEarnExtraLives = false;

  constructor() {
    this.stateMap = initStateMap;
    this.isNavigatedToEarnExtraLives = false;

    setTimeout(async () => {
      try {
        const storedState = mmkvStorage.getString(
          Util.Constants.APP_CONTEXT.EID_FITER_2025
        );

        const result = storedState ? JSON.parse(storedState) : initStateMap;
        const isTimeUp =
          typeof result.nextPlayTime === 'number' &&
          moment().unix() > result.nextPlayTime;
        this.stateMap = {
          ...result,
          nextPlayTime: isTimeUp ? null : result.nextPlayTime,
          prevRouteName: null,
        };
      } catch (err) {
        console.error('error occurred ', err);
        this.stateMap = initStateMap;
      }
    }, 1000);
  }

  async initializeState() {
    try {
      this.isNavigatedToEarnExtraLives = false;
      const config = await Util.RemoteConfig.getEidFiter2025Config();
      this.setGameConfig(config);
      this.ensureInitialAttempts(config.initialTrials);
      this.setMoreLivesServices(config.moreLives);
      this.setInitialNextPlayTime();
      return config;
    } catch (err) {
      console.error('Error fetching config:', err);
      return null;
    }
  }

  private setInitialNextPlayTime(): void {
    const storedState = mmkvStorage.getString(
      Util.Constants.APP_CONTEXT.EID_FITER_2025
    );
    const result = storedState ? JSON.parse(storedState) : initStateMap;
    const isTimeUp =
      typeof result.nextPlayTime === 'number' &&
      moment().unix() > result.nextPlayTime;
    this.stateMap.nextPlayTime = isTimeUp ? null : result.nextPlayTime;
  }

  private setGameConfig(config: GameType): void {
    this.put('maxScore', config.maxScore);
    this.put('playAfterWinningInHours', config.playAfterWinningInHours);
  }

  private ensureInitialAttempts(initialTrials: number): void {
    if (this.getNumberOfAttemptsRemaining() === -1) {
      this.put('numberOfAttemptsRemaining', initialTrials);
    }
  }

  put<K extends keyof GameType>(key: K, value: GameType[K]): void {
    this.stateMap[key] = value;
    try {
      mmkvStorage.set(
        Util.Constants.APP_CONTEXT.EID_FITER_2025,
        JSON.stringify(this.stateMap)
      );
    } catch (err) {
      console.error('GameContext', err);
    }
  }

  get<K extends keyof GameType>(key: K): GameType[K] {
    return this.stateMap[key];
  }

  getNumberOfAttemptsRemaining(): number {
    return this.stateMap.numberOfAttemptsRemaining;
  }

  incrementNumberOfAttemptsRemaining(attempts: number): void {
    this.put(
      'numberOfAttemptsRemaining',
      this.stateMap.numberOfAttemptsRemaining + attempts
    );
  }

  decrementNumberOfAttemptsRemaining() {
    if (this.stateMap.numberOfAttemptsRemaining > 0) {
      this.put(
        'numberOfAttemptsRemaining',
        this.stateMap.numberOfAttemptsRemaining - 1
      );
    }
  }

  getAccumulatedScore(): number {
    return this.stateMap.accumulatedScore;
  }

  getLastWon(): boolean {
    return this.stateMap.lastWon;
  }

  getNextPlayTime(): null | number {
    return this.stateMap.nextPlayTime;
  }

  getLastRoundScore(): number {
    return this.stateMap.lastRoundScore;
  }

  getGifts(): string[] {
    return this.stateMap.gifts;
  }

  IsFirstTime(): boolean {
    return this.stateMap.isFirstTime;
  }

  getMaxScore() {
    return this.stateMap.maxScore;
  }

  getPlayAfterWinningInHours() {
    return this.stateMap.playAfterWinningInHours;
  }

  setOnboardingCompleted(): void {
    this.stateMap.isFirstTime = false;
    try {
      mmkvStorage.set(
        Util.Constants.APP_CONTEXT.EID_FITER_2025,
        JSON.stringify({...this.stateMap, isFirstTime: false})
      );
    } catch (err) {
      console.error('GameContext', err);
    }
  }

  setAccumulatedScore(value: number, addExistingScore = true): void {
    this.put(
      'accumulatedScore',
      (addExistingScore ? this.stateMap.accumulatedScore : 0) + value
    );
    this.put('lastRoundScore', value);
  }

  clearAll(): void {
    this.stateMap = initStateMap;
  }

  setMoreLivesServices(moreLives: any[]) {
    this.stateMap.moreLives = moreLives;
  }

  getMoreLivesServices() {
    return this.stateMap.moreLives;
  }

  GetExtraLivesForEidyaGame2025(successScreen: string): void {
    if (!successScreen) return;
    const selectedService = this.stateMap.moreLives.find((service) =>
      service?.successScreen?.includes(successScreen)
    );
    if (selectedService) {
      this.incrementNumberOfAttemptsRemaining(selectedService.live);
    }
  }
}

export default new GameContext();
