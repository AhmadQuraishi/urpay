// @flow
import {useMemo, useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from '../../../routes/RoutesList';
import {getInviteFriendLink} from '../../../container/rewards/hooks/useLink';
import {Util} from 'urpay/utils';

type RewardButtonsProps = {
  unlockedGift: boolean,
  haveReachedMaxPoints: boolean,
  numberOfAttemptsRemaining: number,
  nextPlayTime: number | null,
  isBudgetConsumed: {current: boolean},
  isTargetWalletEligible: {current: boolean},
  notEligibleRef: {current: any},
  setShowShareView: (boolean) => void,
  userConsumerId: string,
  referralCode: string | null,
};

type RewardButtonsReturn = {
  primaryButtonLabel: string,
  secondaryButtonLabel: string,
  primaryButtonAction: () => void,
  secondaryButtonAction: () => Promise<void>,
  showSecondaryButton: boolean,
  isButtonDisabled: boolean,
};

export const useRewardButtons = (
  props: RewardButtonsProps
): RewardButtonsReturn => {
  const {
    unlockedGift,
    haveReachedMaxPoints,
    numberOfAttemptsRemaining,
    nextPlayTime,
    isBudgetConsumed,
    isTargetWalletEligible,
    notEligibleRef,
    setShowShareView,
    userConsumerId,
    referralCode,
  } = props;

  const {t} = useTranslation();
  const navigation = useNavigation();

  const primaryButtonLabel = useMemo(() => {
    if (unlockedGift || haveReachedMaxPoints) {
      return t('Done.Button');
    }
    return t('PlayAgain.Button', {attempts: numberOfAttemptsRemaining});
  }, [t, haveReachedMaxPoints, unlockedGift, numberOfAttemptsRemaining]);

  const secondaryButtonLabel = useMemo(() => {
    if (unlockedGift || haveReachedMaxPoints) {
      return t('Share.Button');
    }
    return t('InviteFriends.Button');
  }, [t, haveReachedMaxPoints, unlockedGift]);

  const showSecondaryButton = useMemo(() => {
    return !nextPlayTime;
  }, [nextPlayTime]);

  const isButtonDisabled = useMemo(() => {
    return !!nextPlayTime;
  }, [nextPlayTime]);

  const primaryButtonAction = useCallback(() => {
    if (haveReachedMaxPoints || unlockedGift) {
      navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
    } else if (isBudgetConsumed.current || !isTargetWalletEligible.current) {
      notEligibleRef.current?.open();
    } else if (numberOfAttemptsRemaining <= 0) {
      navigation.navigate(PrivateRoutes.EID_AL_FITR_GAME_2025.EARN_MORE_LIVES);
    } else if (numberOfAttemptsRemaining > 0) {
      navigation.navigate(PrivateRoutes.EID_AL_FITR_GAME_2025.EIDIYA_GAME_2025);
    }
  }, [
    numberOfAttemptsRemaining,
    haveReachedMaxPoints,
    unlockedGift,
    navigation,
    isBudgetConsumed,
    isTargetWalletEligible,
    notEligibleRef,
  ]);

  const secondaryButtonAction = useCallback(async () => {
    if (unlockedGift) {
      setShowShareView(true);
      return;
    }
    const inviteUrl = await getInviteFriendLink(userConsumerId);
    if (inviteUrl) {
      Util.Functions.Share(
        t('InviteFriend.shareMess', {link: inviteUrl, code: referralCode})
      );
    } else {
      // Fallback if invite link is not available
      Util.Functions.Share(
        t('InviteFriend.shareMess', {link: '', code: referralCode})
      );
    }
  }, [unlockedGift, userConsumerId, t, referralCode, setShowShareView]);

  return {
    primaryButtonLabel,
    secondaryButtonLabel,
    primaryButtonAction,
    secondaryButtonAction,
    showSecondaryButton,
    isButtonDisabled,
  };
};
