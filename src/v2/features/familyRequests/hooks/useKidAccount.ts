import {useMemo} from 'react';
import {useSelector} from 'react-redux';
import {
  getUserTierCode,
  getUserUpgradeConsumerRules,
} from 'urpay/redux/redux.selectors';

type UseKidAccountReturn = {
  isKidAccount: boolean;
};

export const useKidAccount = (): UseKidAccountReturn => {
  const tierCode = useSelector(getUserTierCode);
  const upgradeConsumerRules = useSelector(getUserUpgradeConsumerRules);

  const isKidAccount = useMemo(
    () =>
      ['EXTERNAL_FAMILY', 'FAMILY'].includes(tierCode) ||
      !!upgradeConsumerRules?.hasPendingLinkToFamilyRequest ||
      !!upgradeConsumerRules?.requiresParentVerification ||
      !!upgradeConsumerRules?.hasPendingMobileChangeRequest,
    [
      upgradeConsumerRules?.hasPendingMobileChangeRequest,
      tierCode,
      upgradeConsumerRules?.hasPendingLinkToFamilyRequest,
      upgradeConsumerRules?.requiresParentVerification,
    ],
  );

  return {isKidAccount};
};
