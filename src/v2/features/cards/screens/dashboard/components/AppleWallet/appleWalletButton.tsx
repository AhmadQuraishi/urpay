import getTestId from 'src/util/getTestId';
import * as React from 'react';
import {
  AppState,
  NativeModules,
  Platform,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import _ from 'lodash';

import Icon from 'src/v2/components/atoms/media/icon';
import Text from 'src/v2/components/atoms/text';

import API from 'src/api';
import { analytics } from 'src/analytics';
import {Util} from 'src/util';

import {useTheme} from 'src/Theme/useTheme';
import {useEffect, useState} from 'react';
import { AppStylesV2 } from 'src/AppV2.style';

type Props = {
  onPress: () => void;
  style?: ViewStyle;
  size?: number;
  cardSuffix: string;
  embossingName?: string;
  vpan: string;
  disabled: boolean;
  cardProduct: string;
};

export const ButtonAddToWallet = (props: Props): React.ReactElement | null => {
  const {AppStylesV2} = useTheme();
  const [isAppleAvailable, setIsAppleAvailable] = useState<boolean | undefined>(
    undefined
  );

  useEffect(() => {
    const appStateSubscription = AppState.addEventListener(
      'change',
      _handleAppStateChange
    );
    return () => {
      appStateSubscription.remove();
    };
  }, [props.cardSuffix]);

  useEffect(() => {
    checkIfWeShowAddToWallet();
  }, [props.cardSuffix]);

  const _handleAppStateChange = async (nextAppState: string) => {
    if (nextAppState === 'active') {
      checkIfWeShowAddToWallet();
    }
  };

  const checkIfWeShowAddToWallet = async () => {
    if (Platform.OS === 'ios') {
      NativeModules.AppleWallet.CheckIfCardAdded(
        '',
        async (cardsList: string[], cardsListWatch: string[]) => {
          let foundInPhoneList;
          let foundInWatchList;
          foundInPhoneList = _.find(cardsList, (x) => {
            if (x.substring(1) === props.cardSuffix.substr(-4)) {
              return true;
            }
            return false;
          });
          foundInWatchList = _.find(cardsListWatch, (x) => {
            if (x.substring(1) === props.cardSuffix.substr(-4)) {
              return true;
            }
            return false;
          });
          if (!foundInPhoneList) {
            setIsAppleAvailable(true);
            return;
          }
          if (!foundInWatchList) {
            NativeModules.AppleWallet.CheckIfWatchPaired((paired: boolean) => {
              if (paired === true) {
                setIsAppleAvailable(true);
                return;
              }
            });
          }
          const cardAvailabilityPhone = _.find(cardsList, (x) => {
            return props.cardSuffix.substr(-4) === x?.substr(-4);
          });
          const cardAvailabilityWatch = _.find(cardsListWatch, (x) => {
            return props.cardSuffix.substr(-4) === x?.substr(-4);
          });
          if (
            (cardAvailabilityPhone && cardAvailabilityPhone[0] === 'Y') ||
            (cardAvailabilityWatch && cardAvailabilityWatch[0] === 'Y')
          ) {
            setIsAppleAvailable(true);
          } else {
            setIsAppleAvailable(false);
          }
        }
      );
    }
  };

  const addToWallet = () => {
    analytics.onButtonPress('AddToAppleWallet');
    try {
      const cardSuffix = props.cardSuffix.substr(-4);
      const name = props?.embossingName || '';

      Util.Functions.AddToAppleWallet(
        name,
        cardSuffix,
        true,
        async (result) => {
          const response = await API.API_Calls.General.addToApplePay({
            nonce: result.nonce,
            nonceSignature: result.nonceSignature,
            apexCertificates: result.certificates,
            networkName: props.cardProduct === '0003' ? 'VisaMadaCo' : 'Visa',
            vpan: props.vpan,
          });
          Util.Functions.ConfirmAddToAppleWallet(
            response.body.activationCode,
            response.body.encryptedPassData,
            response.body.wrappedKey || '',
            response.body.ephemeralPublicKey || '',
            () => {
              checkIfWeShowAddToWallet();
            }
          );
        }
      );
    } catch (e) {
      console.error('addToWallet', e);
    }
  };

  if (isAppleAvailable === undefined) {
    return null;
  }

  if (isAppleAvailable === false) {
    return (
      <View {...props} style={style.notAvailable}>
        <Icon name={'AddToAppleWallet'} width={32} height={24} />
        <Text
            color={AppStylesV2.background_dark}
          weight={'light'}
          label={{key: 'Cards.ApplePay.Hint'}}></Text>
      </View>
    );
  }

  return (
    <TouchableOpacity
      {...props}
      onPress={addToWallet}
      style={style.mainContainer}
      disabled={props.disabled}>
      <Icon
        name="AddToAppleWallet"
        width={32}
        height={24}

      />
      <Text label={{key: 'Add to Apple Wallet'}} color={AppStylesV2.content_inverted} />
    </TouchableOpacity>
  );
};

const style = StyleSheet.create({
  mainContainer: {
    height: 48,
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: AppStylesV2.border_radius_16,
    backgroundColor: AppStylesV2.background_dark,
    color: AppStylesV2.content_inverted,
  },
  notAvailable: {
    height: 48,
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: AppStylesV2.border_radius_16,
    backgroundColor: AppStylesV2.background_disabled,
  },
});
