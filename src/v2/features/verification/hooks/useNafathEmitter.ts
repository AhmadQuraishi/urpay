import {crashlyticsRecordError} from 'urpay/utils';
import delay from 'lodash/delay';
import * as React from 'react';
import {useEffect} from 'react';
import {AppState} from 'react-native';

interface IProps {
  getNafathRequestStatus: () => Promise<void>;
}

export const useNafathEmitter = ({
  getNafathRequestStatus,
}: IProps): React.ReactNode => {
  useEffect(() => {
    const onAppStateChange = (nextAppState: string) => {
      if (nextAppState === 'active') {
        delay(async () => {
          try {
            getNafathRequestStatus();
          } catch {
            crashlyticsRecordError(
              new Error('NafathVerification onAppStateChange Func Failed')
            );
          }
        }, 3000);
      }
    };

    const appStateSubscription = AppState.addEventListener(
      'change',
      onAppStateChange
    );

    return () => {
      appStateSubscription.remove();
    };
  }, [getNafathRequestStatus]);

  return null;
};
