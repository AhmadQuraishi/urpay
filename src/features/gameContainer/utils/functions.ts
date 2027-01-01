import {useEffect, useState} from 'react';
import {getAppStyle} from 'src/Theme/util';
import API from 'urpay/api';
import AppContext from 'urpay/utils/AppContext';
import {Util} from 'urpay/utils/index';
import analyticsService from './analytics';
import Config from './config';
import {GAME_STATUS, MORE_ATTEMPS_CLICK} from './constants';
import languageUtil from 'urpay/utils/languageUtil';

export function useTimeRemaining(targetDate: Date) {
  const [remainingTime, setRemainingTime] = useState(() =>
    calculateRemaining(targetDate)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const updated = calculateRemaining(targetDate);
      setRemainingTime(updated);

      if (updated.total <= 0) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return remainingTime;
}

function calculateRemaining(targetDate: Date) {
  const now = new Date();
  const diffMs = targetDate.getTime() - now.getTime();

  if (diffMs <= 0) {
    return {
      total: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const seconds = Math.floor((diffMs / 1000) % 60);
  const minutes = Math.floor((diffMs / 1000 / 60) % 60);
  const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  return {
    total: diffMs,
    days,
    hours,
    minutes,
    seconds,
  };
}

export const isEligibleDate = () => {
  const data = Config.getInstance().getConfig();
  const now = new Date();
  const start = new Date(data.startDate);
  const end = new Date(data.endDate);

  return now >= start && now <= end;
};

export const convertDate = (date) => {
  const data = new Date(date);
  const day = String(data.getDate()).padStart(2, '0');
  const month = String(data.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const year = data.getFullYear();

  const formattedDate = `${day}/${month}/${year}`;
  return formattedDate;
};

export const avatarColor = (gender) => {
  const AppStyles = getAppStyle();
  return gender?.toLowerCase?.() === 'm' || gender?.toLowerCase?.() === 'male'
    ? AppStyles.primary_turquoise_500
    : AppStyles.rosePink;
};

const getValueByKeyPath = (obj: any, path: string): any => {
  if (!obj || typeof path !== 'string') return undefined;

  try {
    return path.split('.').reduce((acc, key) => acc?.[key], obj);
  } catch (error) {
    console.warn('Failed to get value by key path:', path, error);
    return undefined;
  }
};

const fetchLastTransactionReference = async (): Promise<string | null> => {
  try {
    const walletID = AppContext.get(
      Util.Constants.ASYNC_STORAGE_KEYS.WALLET_ID,
      true
    );
    if (!walletID) {
      console.warn('Wallet ID is missing in AsyncStorage');
      return null;
    }

    const transactionResponse =
      await API.API_Calls.Transfers.transactionHistory({
        offset: 0,
        limit: 1,
        walletNum: walletID,
      });

    if (!transactionResponse.withError) {
      return (
        transactionResponse.body.transactions?.[0]?.transactionReferenceId ||
        null
      );
    }
  } catch (error) {
    console.error('Failed to fetch last transaction reference:', error);
  }

  return null;
};

const addGameAttempt = async (transactionReferenceNumber, responseUrl) => {
  try {
    await API.API_Calls.GameContainer.addAttempts({
      transactionReferenceNumber,
    });

    const moreAttemptsContext = AppContext.get(MORE_ATTEMPS_CLICK, true);
    const isFromGame = moreAttemptsContext?.endpoints?.some((endpoint) =>
      responseUrl.includes(endpoint.url)
    );

    analyticsService.logMoreAttemptsEvent(
      isFromGame,
      moreAttemptsContext?.name
    );

    if (isFromGame) {
      AppContext.delete(MORE_ATTEMPS_CLICK, true);
    }
  } catch (error) {
    console.error('Error calling addAttempts API:', error);
  }
};
export const onGameExecuted = async (response) => {
  try {
    const config = Config.getInstance();

    if (
      config.checkStatus() !== GAME_STATUS.RUNNING ||
      response.data?.header?.status?.code !== 'I000000'
    )
      return;

    const normalizedResponseUrl = response.config.url ?? '';

    const whiteListedAPIs = config.getWhiteListedAPIs();

    const matchedEndpoint = whiteListedAPIs.find((service) => {
      const pattern = service.pattern;
      const url = service.url;

      if (pattern) {
        return new RegExp(pattern, 'g').test(normalizedResponseUrl);
      } else {
        return normalizedResponseUrl.includes(url);
      }
    });

    if (!matchedEndpoint) return;

    const transactionReferenceNumber = matchedEndpoint.key
      ? getValueByKeyPath(response.data, matchedEndpoint.key)
      : await fetchLastTransactionReference();

    if (!transactionReferenceNumber) {
      console.warn('No transaction reference number found');
      return;
    }

    await addGameAttempt(transactionReferenceNumber, normalizedResponseUrl);
  } catch (error) {
    console.error('Error in onGameExecuted:', error);
  }
};

export const getConsumerShortName = (you) => {
  try {
    const names = languageUtil
      .translate(AppContext.getUserDetails().consumerName)
      ?.split(' ');

    const namesEn = AppContext.getUserDetails().consumerName?.en?.split(' ');

    const userName =
      (names[0] || namesEn[0]) +
      ' ' +
      (names[names.length - 1] || namesEn[namesEn.length - 1]);

    return `${userName} ${you ? languageUtil.t('AdhaEid.Win.Hint1') : ''}`;
  } catch (error) {
    console.error('Error in onGameExecuted:', error);
  }

  return AppContext.getUserDetails()?.firstNameAndLastNameBasedOnLang;
};
export const getConsumerFullName = () => {
  try {
    return languageUtil.translate(AppContext.getUserDetails().consumerName);
  } catch (error) {
    console.error('Error in onGameExecuted:', error);
  }

  return '';
};
