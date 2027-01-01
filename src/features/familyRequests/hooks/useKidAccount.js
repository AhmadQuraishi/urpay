//@flow

import getTestId from 'urpay/utils/getTestId';
import {useMemo} from 'react';
import {useSelector} from 'react-redux';
import {
  getUserTierCode,
  getUserUpgradeConsumerRules,
} from 'urpay/redux/redux.selectors';

type ReturnType = {
  isKidAccount: boolean,
};

export const useKidAccount = (): ReturnType => {
  const tierCode = useSelector(getUserTierCode);
  const upgradeConsumerRules = useSelector(getUserUpgradeConsumerRules);

  const isKidAccount = useMemo(
    () =>
      ['EXTERNAL_FAMILY', 'FAMILY'].includes(tierCode) ||
      upgradeConsumerRules?.hasPendingLinkToFamilyRequest ||
      upgradeConsumerRules?.requiresParentVerification ||
      upgradeConsumerRules?.hasPendingMobileChangeRequest,
    [
      upgradeConsumerRules?.hasPendingMobileChangeRequest,
      tierCode,
      upgradeConsumerRules?.hasPendingLinkToFamilyRequest,
      upgradeConsumerRules?.requiresParentVerification,
    ]
  );

  return {isKidAccount};
};
