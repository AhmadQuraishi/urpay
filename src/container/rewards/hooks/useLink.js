import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import branchIo from 'urpay/utils/branchIo';
import API from 'urpay/api';

type Props = {
  consumerId?: string | null,
};
let countOfFailed = 0;
export const useLink = (props: Props): string | null => {
  const {height, width} = Util.Functions.GetDeviceDimensions();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [link, setLink] = React.useState(null);

  const getLink = React.useCallback(async () => {
    if (props.consumerId) {
      getInviteFriendLink(props.consumerId)
        .then((inviteUrl) => {
          setLink(inviteUrl);
        })
        .catch((error) =>
          dispatch(SetToast(API.getErrorMessage(error.errorCode), 'warning'))
        );
    }
  }, [props.consumerId]);

  React.useEffect(() => {
    getLink();
  }, [getLink]);

  return link;
};

export const getInviteFriendLink = async (consumerId) => {
  return new Promise(async (resolve, reject) => {
    // Check if user is entitled to Branch.io referral features
    if (!Util.Functions.isBranchIOEntitled()) {
      return;
    }

    let encData = Util.Functions.AESEncryption(
      consumerId,
      Util.Constants.REFERRAL_KEY.base64Key,
      true
    );
    let inviteLink = await AsyncStorage.getItem(
      Util.Constants.ASYNC_STORAGE_KEYS.APP_LINK
    );

    const isValidInviteLink = (url) => {
      return url && url.length > 10 && url.includes('invite.urpay.sa');
    };

    if (isValidInviteLink(inviteLink)) {
      resolve(inviteLink);
      return;
    }

    for (let i = 0; i < 3; i++) {
      try {
        inviteLink = await branchIo.generateBranchLink({
          canonicalIdentifier: 'dashboard',
          customMetadata: {deep_link_value: encData},
          linkProperty: {
            feature: 'sharing',
            channel: 'mobile',
            campaign: 'Referral_gift',
          },
        });

        if (isValidInviteLink(inviteLink)) {
          AsyncStorage.setItem(
            Util.Constants.ASYNC_STORAGE_KEYS.APP_LINK,
            inviteLink
          ).then;
          resolve(inviteLink);
          return;
        }
      } catch (e) {
        console.log('checking==>', e);
      }
    }
    reject('Failed to generate deep link');
  });
};
