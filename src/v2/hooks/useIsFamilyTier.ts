import {useMemo} from 'react';
import {useSelector} from 'react-redux';
import {getUserTierDetails} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';

export const useIsFamilyTier = () => {
  const tierDetails = useSelector(getUserTierDetails);

  const isFamilyTier = useMemo(
    () =>
      [
        Util.Constants.TIER_CODES.FAMILY,
        Util.Constants.TIER_CODES.EXTERNAL_FAMILY,
      ].includes(tierDetails?.code),
    [tierDetails?.code]
  );

  return isFamilyTier;
};
