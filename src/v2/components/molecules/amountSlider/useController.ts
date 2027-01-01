import {useCallback, useEffect, useMemo, useRef} from 'react';
import {debounce} from 'lodash';
import {Util} from 'urpay/utils/index';
import {AmountFilter, AmountSliderRef} from './types';

export const MAX_PRICE_RANGE = 8000;
export const MIN_PRICE_RANGE = 1;

interface PriceRange {
  min: number;
  max: number;
}

interface IUseControllerProps {
  prevAmountFilter?: AmountFilter;
  onAmountChanged?: (filter: AmountFilter) => void;
  debounceMs?: number;
}

interface IAmountSliderController {
  amountSliderRef: React.RefObject<AmountSliderRef>;
  onAmountChanged: (filter: AmountFilter) => void;
  onSliderLayout: () => void;
  priceRange: PriceRange;
}

const useAmountSliderController = ({
  prevAmountFilter,
  onAmountChanged: externalOnAmountChanged,
  debounceMs = 500,
}: IUseControllerProps = {}): IAmountSliderController => {
  const amountSliderRef = useRef<AmountSliderRef>(null);

  const priceRange = useMemo((): PriceRange => {
    const config = Util.RemoteConfig.getMarketplaceConfig();
    return {
      min: Math.max(
        config?.priceRange?.min ?? MIN_PRICE_RANGE,
        MIN_PRICE_RANGE
      ),
      max: config?.priceRange?.max ?? MAX_PRICE_RANGE,
    };
  }, []);

  const debouncedAmountChange = useMemo(
    () =>
      debounce((filter: AmountFilter) => {
        console.log('Debounced onAmountChanged:', filter);
        externalOnAmountChanged?.(filter);
      }, debounceMs),
    [externalOnAmountChanged, debounceMs]
  );

  const onAmountChanged = useCallback(
    (filter: AmountFilter) => {
      debouncedAmountChange(filter);
    },
    [debouncedAmountChange]
  );

  const onSliderLayout = useCallback(() => {
    if (prevAmountFilter && amountSliderRef.current) {
      amountSliderRef.current.updateFilter(prevAmountFilter);
      console.log('Applied prevAmountFilter on layout:', prevAmountFilter);
    }
  }, [prevAmountFilter]);

  useEffect(() => {
    return () => {
      debouncedAmountChange.cancel();
    };
  }, [debouncedAmountChange]);

  return {
    amountSliderRef,
    onAmountChanged,
    onSliderLayout,
    priceRange,
  };
};

export default useAmountSliderController;