import {getAppStyle} from 'src/Theme/util';
import API from 'urpay/api';
import AppContext from 'urpay/utils/AppContext';
import {Util} from 'urpay/utils/index';
import gameCenterAnalytics from './analytics';
import {GAME_STATUS, MORE_ATTEMPTS_CLICK} from './constants';
import languageUtil from 'urpay/utils/languageUtil';
import Config from './config';

export const convertDate = (date: Date | string) => {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
};

export const avatarColor = (gender?: string) => {
  const AppStyles = getAppStyle();
  return gender?.toLowerCase?.() === 'm' || gender?.toLowerCase?.() === 'male'
    ? AppStyles.primary_turquoise_500
    : AppStyles.rosePink;
};

export const getConsumerShortName = (appendYou?: boolean) => {
  try {
    const names = languageUtil
      .translate(AppContext.getUserDetails().consumerName)
      ?.split(' ');
    const namesEn = AppContext.getUserDetails().consumerName?.en?.split(' ');
    const userName =
      (names[0] || namesEn[0]) +
      ' ' +
      (names[names.length - 1] || namesEn[namesEn.length - 1]);
    return `${userName} ${appendYou ? languageUtil.t('AdhaEid.Win.Hint1') : ''}`;
  } catch {
    return AppContext.getUserDetails()?.firstNameAndLastNameBasedOnLang ?? '';
  }
};

const getValueByKeyPath = (obj: any, path: string): any => {
  if (!obj || typeof path !== 'string') return undefined;
  try {
    return path.split('.').reduce((acc, key) => acc?.[key], obj);
  } catch {
    return undefined;
  }
};

const fetchLastTransactionReference = async (): Promise<string | null> => {
  try {
    const walletID = AppContext.get(
      Util.Constants.ASYNC_STORAGE_KEYS.WALLET_ID,
      true,
    );
    if (!walletID) return null;

    const transactionResponse = await API.API_Calls.Transfers.transactionHistory(
      {offset: 0, limit: 1, walletNum: walletID},
    );

    if (!transactionResponse.withError) {
      return transactionResponse.body.transactions?.[0]?.transactionReferenceId ?? null;
    }
  } catch {}
  return null;
};

export const onGameExecuted = async (response: any) => {
  try {
    const config = Config.getInstance();
    if (
      config.checkStatus() !== GAME_STATUS.RUNNING ||
      response.data?.header?.status?.code !== 'I000000'
    )
      return;

    const normalizedResponseUrl = response.config.url ?? '';
    const whiteListedAPIs = config.getWhiteListedAPIs();

    const matchedEndpoint = whiteListedAPIs.find((service: any) => {
      if (service.pattern) {
        return new RegExp(service.pattern, 'g').test(normalizedResponseUrl);
      }
      return normalizedResponseUrl.includes(service.url);
    });

    if (!matchedEndpoint) return;

    const transactionReferenceNumber = (matchedEndpoint as any).key
      ? getValueByKeyPath(response.data, (matchedEndpoint as any).key)
      : await fetchLastTransactionReference();

    if (!transactionReferenceNumber) return;

    await API.API_Calls.GameContainer.addAttempts({transactionReferenceNumber});

    const moreAttemptsContext = AppContext.get(MORE_ATTEMPTS_CLICK, true);
    const isFromGame = moreAttemptsContext?.endpoints?.some((endpoint: any) =>
      normalizedResponseUrl.includes(endpoint.url),
    );
    gameCenterAnalytics.logMoreAttemptsEvent(isFromGame, moreAttemptsContext?.name);
    if (isFromGame) {
      AppContext.delete(MORE_ATTEMPTS_CLICK, true);
    }
  } catch (error) {
    console.error('Error in onGameExecuted:', error);
  }
};
