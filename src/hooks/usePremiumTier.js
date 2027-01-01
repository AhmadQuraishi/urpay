import {useSelector} from 'react-redux';

import {getUserTierCode} from 'src/redux/redux.selectors';
import {Util} from 'src/util';

export const usePremiumTier = () => {
  const tierCode = useSelector(getUserTierCode);
  const isPremiumTier = tierCode === Util.Constants.TIER_CODES.PREMIUM;

  return {
    isPremiumTier,
  };
};
