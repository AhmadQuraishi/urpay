import {useEffect, useMemo} from 'react';
import {useSelector} from 'react-redux';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {useLimitConsumption} from 'src/v2/hooks/useLimitConsumption';
import deriveLimits, {ConsumedLimitInput, DerivedLimits} from './deriveLimits';

const useController = (type: 'INCOMING' | 'OUTGOING' = 'OUTGOING') => {
  const wallets = useSelector(getUserWallets);
  const walletId = wallets?.[0]?.id;

  const {limit, getConsumption, consumptionLoading} = useLimitConsumption();

  useEffect(() => {
    if (walletId) {
      getConsumption(walletId, type);
    }
    // getConsumption is recreated each render; walletId/type are the real inputs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletId, type]);

  // The hook spreads the full getWalletConsumedLimit response into `limit`,
  // so the daily/monthly consumption + remaining-limit fields are present once
  // it has loaded. Cast to the shape deriveLimits reads.
  const consumed = limit as unknown as ConsumedLimitInput;
  const hasData = consumed?.totalMonthlyOutgoingConsumption !== undefined;

  const derived: DerivedLimits | null = useMemo(
    () => (hasData ? deriveLimits(consumed, type) : null),
    [hasData, consumed, type]
  );

  return {isLoading: consumptionLoading, hasData, derived};
};

export default useController;
