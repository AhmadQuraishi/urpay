import {useState, useCallback, useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Util} from 'urpay/utils';
import branchIo from 'urpay/utils/branchIo';

const MAX_RETRIES = 3;

const isValidInviteLink = (url: string | null): boolean => {
  return !!url && url.length > 10 && url.includes('invite.urpay.sa');
};

export const getInviteFriendLink = async (
  consumerId: string,
): Promise<string> => {
  if (!Util.Functions.isBranchIOEntitled()) {
    return "";
  }

  const encData = Util.Functions.AESEncryption(
    consumerId,
    Util.Constants.REFERRAL_KEY.base64Key,
    true,
  );

  const cachedLink = await AsyncStorage.getItem(
    Util.Constants.ASYNC_STORAGE_KEYS.APP_LINK,
  );

  if (isValidInviteLink(cachedLink)) {
    return cachedLink!;
  }

  for (let i = 0; i < MAX_RETRIES; i++) {
    try {
      const inviteLink = await branchIo.generateBranchLink({
        canonicalIdentifier: 'dashboard',
        customMetadata: {deep_link_value: encData},
        linkProperty: {
          feature: 'sharing',
          channel: 'mobile',
          campaign: 'Referral_gift',
        },
      } as any);

      if (isValidInviteLink(inviteLink)) {
        await AsyncStorage.setItem(
          Util.Constants.ASYNC_STORAGE_KEYS.APP_LINK,
          inviteLink!,
        );
        return inviteLink!;
      }
    } catch (e) {
      console.error('getInviteFriendLink retry error:', e);
    }
  }

  throw new Error('Failed to generate deep link');
};

const useInviteLink = (consumerId: string | null) => {
  const [link, setLink] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLink = useCallback(async () => {
    if (!consumerId) {
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const inviteUrl = await getInviteFriendLink(consumerId);
      setLink(inviteUrl);
    } catch (e: any) {
      setError(e?.message || 'Failed to generate invite link');
    } finally {
      setLoading(false);
    }
  }, [consumerId]);

  useEffect(() => {
    fetchLink();
  }, [fetchLink]);

  return {link, loading, error, refetch: fetchLink};
};

export default useInviteLink;
